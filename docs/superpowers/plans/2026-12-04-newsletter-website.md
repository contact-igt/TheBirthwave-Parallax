# Newsletter Website Implementation Plan

**Goal:** Connect the Birthwave public website to the existing newsletter API.

**Architecture:** Use a same-origin website endpoint to forward only the four supported newsletter actions to the configured blog API. Render a consent-based subscription form in the Template 2 sidebar, and provide verify, unsubscribe and resubscribe pages that submit tokens only when a reader confirms the action.

**Tech stack:** Next.js App Router, React, TypeScript, existing Birthwave newsletter API.

**Constraints:** Keep tokens out of logs and referrers; set token pages to noindex and responses to no-store; never execute token actions on a GET or prefetch. Use existing BLOG_API_BASE_URL; do not expose credentials.

## Tasks

1. Add a fixed-action POST proxy with input validation, safe error handling and tests for unsupported actions, upstream failure and successful forwarding.
2. Add accessible subscribe form with explicit consent and generic response; integrate the CMS-provided sidebar fields for Template 2.
3. Add verification, unsubscribe and resubscribe pages with explicit confirmation, missing-token and expired-link states, noindex and no-referrer metadata.
4. Run website tests, lint and build; test the complete flow against a controlled API fixture. Document deployment configuration and separately verify live email delivery when available.
