# Working in vn/ui

Read PLAN.md for milestones and handoff status. The web app uses Next.js App Router and exports static files. Keep base UI monochromatic, use Geist fonts, and reserve color for status and the live specimen previews. English is the default documentation language.

Keep components and relative-import helpers in packages/registry/src. The website and CLI use this same source. Browser state belongs in client components. Use native controls or accessible primitives, explicit labels, visible focus and controlled/default-value pairs. Put financial and calendar calculations in pure modules with fixtures. Document the source, effective date, redistribution terms and coverage of each dataset. Keep examples synthetic.

Keep generated Next.js `next-env.d.ts`, `.next`, static `out`, registry payloads and local `.vercel` metadata out of Git. `pnpm typecheck` runs `next typegen` to recreate the Next.js declarations in a fresh checkout.

Do not publish, deploy, invent upstream links, add trackers or overwrite a consumer's existing source without explicit opt-in. Review local installation using a temporary project. Keep generated registry contents reproducible from original source.

Use pnpm install, pnpm dev, pnpm lint, pnpm typecheck, pnpm test, pnpm build and pnpm e2e. Update PLAN.md with the commands actually verified and any remaining gaps. Workspaces separate the web, CLI and component source. Prefer ordinary workspace scripts to a task orchestrator until caching warrants it.
