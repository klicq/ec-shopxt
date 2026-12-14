# Casa Velora engineering rules

- Maintain the warm ivory, olive, architectural editorial identity and the specified Cormorant Garamond / Manrope typography.
- Preserve complete Italian and English localization. Keep storefront copy free of demo labels and repeated disclaimers, as requested by the user; document implementation limits in the repository. Keep action confirmations accurate.
- Keep product data separate from reusable, strictly typed components.
- Avoid generic layouts, fabricated commercial claims, unnecessary dependencies, backends, tracking, real authentication and payment processing.
- Respect and document image and font licensing. Never reuse unrelated customer assets.
- Preserve keyboard accessibility, native modal focus management and reduced-motion support.
- Store only validated, versioned demonstration state. Never persist personal form data.
- Run lint, type checks, production build, and important browser journeys after relevant changes.
- Do not deploy or push without explicit user approval. Do not modify unrelated repositories or files outside this workspace.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
