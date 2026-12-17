import 'server-only';
import { cache } from 'react';
import { blogQuery, parseBlogDetail, parseBlogList, redirectSlug, type BlogQuery, type BlogItem } from './contract';
import { createBlogTransport } from './transport';

export class BlogUnavailable extends Error {}
export function blogDesignPreview() { return process.env.NODE_ENV === 'development' && process.env.BLOG_DESIGN_PREVIEW === 'true'; }
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function clientPublicId() { return process.env.BLOG_CLIENT_PUBLIC_ID?.trim() ?? ''; }
export function blogConfigured() { return Boolean(process.env.BLOG_API_BASE_URL?.trim()) && (blogDesignPreview() || UUID.test(clientPublicId())); }
const read = createBlogTransport();

async function request(path: string) {
  const base = process.env.BLOG_API_BASE_URL?.trim().replace(/\/$/, '');
  if (!base) throw new BlogUnavailable('Blog API is not configured');
  const preview = blogDesignPreview();
  const id = clientPublicId();
  if (!preview && !UUID.test(id)) throw new BlogUnavailable('Blog client is not configured');
  try {
    const route = preview ? '/public/blogs' : `/public/clients/${id.toLowerCase()}/blogs`;
    const url = new URL(`${base}${route}${path}`);
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) throw new Error('Invalid API URL');
    return await read(url.href, path.startsWith('?') ? parseBlogList : parseBlogDetail);
  } catch (error) {
    if (error instanceof BlogUnavailable) throw error;
    throw new BlogUnavailable('Could not read public articles');
  }
}
export const getBlogList = cache(async (query: BlogQuery = {}) => {
  try {
    if (!query.category?.trim()) {
      const result = await request(`?${blogQuery(query)}`);
      return parseBlogList(result.data);
    }
    const all = await getBlogIndex();
    const category = query.category.trim().toLocaleLowerCase();
    const search = query.search?.trim().toLocaleLowerCase() ?? '';
    const matching = all.filter((item) => item.category?.toLocaleLowerCase() === category && (!search || `${item.title} ${item.excerpt ?? ''}`.toLocaleLowerCase().includes(search)));
    const limit = 12;
    const page = Number.isFinite(query.page) ? Math.max(1, Math.min(10000, Math.floor(query.page!))) : 1;
    const totalPages = Math.ceil(matching.length / limit);
    return { items: matching.slice((page - 1) * limit, page * limit), pagination: { page, limit, total_items: matching.length, total_pages: totalPages, has_next_page: page < totalPages, has_previous_page: page > 1 } };
  } catch (error) {
    if (error instanceof BlogUnavailable) throw error;
    throw new BlogUnavailable('Invalid blog listing');
  }
});
export const getBlogDetail = cache(async (slug: string) => {
  try { redirectSlug({ slug }); } catch { return { kind: 'missing' as const }; }
  const result = await request(`/${encodeURIComponent(slug)}`);
  if (result.status === 404) return { kind: 'missing' as const };
  try {
    if (result.status === 301) return { kind: 'redirect' as const, slug: redirectSlug(result.data) };
    const article = parseBlogDetail(result.data);
    return article.slug === slug ? { kind: 'article' as const, article } : { kind: 'redirect' as const, slug: article.slug };
  } catch { throw new BlogUnavailable('Invalid public article'); }
});
/** Complete published index: also supplies CMS-defined categories and sitemap URLs. */
export const getBlogIndex = cache(async () => {
  const items: BlogItem[] = []; const seen = new Set<string>();
  for (let page = 1; page <= 1000; page++) {
    const response = await request(`?${blogQuery({ page, limit: 100 })}`);
    let result: ReturnType<typeof parseBlogList>;
    try { result = parseBlogList(response.data); } catch { throw new BlogUnavailable('Invalid blog listing'); }
    if (result.pagination.page !== page) throw new BlogUnavailable('Invalid index page');
    for (const item of result.items) if (!seen.has(item.slug)) { seen.add(item.slug); items.push(item); }
    if (!result.pagination.has_next_page) return items;
    if (!result.items.length) throw new BlogUnavailable('Incomplete index');
  }
  throw new BlogUnavailable('Blog index pagination limit reached');
});
