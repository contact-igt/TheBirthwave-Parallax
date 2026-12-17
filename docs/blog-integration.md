# Public blog integration

The website owns `/blog` and `/blog/[slug]`. The separate blog platform owns admin, API, database and uploads. No admin credentials are needed by this website.

## Configuration
The Invictus Blog CRM production API is `https://invictusblogcrm-production.up.railway.app/api/v1`. The website uses the backend's tenant-aware public routes. Set `BLOG_API_BASE_URL` to the API prefix and `BLOG_CLIENT_PUBLIC_ID` to The Birthwave client's public UUID from Platform Admin. Set both in the website's local environment and its Vercel production environment. Local environment files are ignored by Git and do not configure Vercel automatically.

An earlier check on 25 October 2026 used the previous Railway endpoint and returned an empty list. That check predates the tenant-aware API route and does not verify the current production URL, Birthwave client UUID, or current website connection. Live production verification was not performed as part of this code change.

Set `BLOG_API_BASE_URL` in the website's server environment, including `/api/v1` and no trailing slash. Set `BLOG_CLIENT_PUBLIC_ID` to the tenant's public UUID. The website reads from `/public/clients/{clientPublicId}/blogs` and newsletter actions use `/public/clients/{clientPublicId}/newsletter/...`. The client UUID is a public tenant identifier, not an access token. Never expose admin credentials or backend secrets in this website. Keep these variables server-side without a `NEXT_PUBLIC_` prefix. Restart Next after changing local env values and redeploy after changing Vercel env values.

Without the variable the journal renders an unavailable state and is noindex; no mock articles are returned. Sitemap excludes the journal until published content is available. Production deployment requires the approved disclaimer, configured image storage and actual reviewed articles.

## Behaviour
- All CMS reads are server-side. Search is sent to the public API. Categories are derived from published block data and filtered in the website because the current backend list contract does not accept a category query. The most recently published article is featured because the contract has no featured flag.
- Initial content is server-rendered. A bounded process-local cache keeps validated upstream 200 responses fresh for 60 seconds (maximum 500 entries), then checks upstream synchronously using ETags. A refreshed 404 or 301 immediately evicts the old content. Network/5xx failures may reuse a successful response only until it is 120 seconds old; beyond that the unavailable/error state appears. Errors and redirects are never cached. Upstream fetch uses no-store so Next's unbounded stale-while-revalidate behaviour cannot retain unpublished content indefinitely. Serverless cold starts simply read upstream again.
- Upstream 404 becomes website 404. The current backend does not expose historical-slug redirect data, so renamed slugs need a separate redirect feature before the website can preserve those URLs.
- Published HTML is read from the backend's `published_version.content_html`; structured blocks, SEO fields, and template keys are mapped from that same immutable published snapshot. Optional enabled built-in blocks are rendered; feedback/newsletter are deliberately ignored. Both built-in layouts are supported. Custom templates are outside this contract.
- SEO overrides, medical review, published/modified dates, social metadata and JSON-LD come from the published snapshot. Search/category/page variants are noindex. The sitemap reads every list page and excludes alternate-canonical articles and historical URLs.
- Images use CMS-sized variants directly, avoiding a broad remote-image optimizer allowlist. Broken/missing images have a neutral fallback. The source alt text is retained.
- The sitemap is generated at request time, so an unavailable CMS cannot block the website build. It uses the adapter's 60-second cache. If the configured API remains unavailable beyond the bounded stale window, the sitemap request fails rather than returning a misleading partial list; restore API connectivity to recover. The API must be reachable from the deployed website runtime.

## Local visual verification
The fixture server in `tests/support/blog-fixture-server.mjs` is only for development testing. Run it separately, then start Next with `BLOG_API_BASE_URL=http://127.0.0.1:5107/api/v1`, `BLOG_DESIGN_PREVIEW=true`, and a separate `NEXT_DIST_DIR` if another dev server is running. Preview mode is recognised only in development, adds a sample-content notice, prevents indexing and excludes blog sitemap entries. Never point production at the fixture server. Real CMS verification must use its own endpoint without preview mode.

## Launch checks
1. Confirm the production API URL and Birthwave client public UUID; set both server environment variables.
2. Publish reviewed content in the separate admin. Never promote local gate-test articles.
3. Verify listing, search, media, both layouts and review/disclaimer wording.
4. Rename a test published article and verify same-domain redirect; unpublish and verify current and historical URLs return 404 after cache refresh.
5. Check sitemap.xml, canonical, JSON-LD and mobile navigation.

No deployment, Git push or CMS data changes were performed by this implementation.
