# Battleground — Cloudflare deployment

## Page Access enforcement

The Admin Console controls the `army` page policy. Every request must pass the application's server-side `page-access.js` check; hiding a tile is not sufficient.

Deploy the repository through its `wrangler.jsonc` with `_worker.js` as the Worker entrypoint. This configuration routes **all** static-asset requests through the central access guard and binds `AUTH_SERVICE` to the `user-management` Worker. If deploying with Cloudflare Pages instead, include `_worker.js` in the Pages output root as an advanced-mode Worker, and configure the same `AUTH_SERVICE → user-management` service binding in project settings.

Do not deploy as static-only Pages assets: without the Worker, direct URLs bypass the Admin Console permissions. When the policy service is unavailable, the Worker denies access with HTTP 503 rather than serving the application.
