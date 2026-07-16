# Steamline docs

The documentation site for [Steamline](https://github.com/LightCreator1007/steamline), built with
[Astro](https://astro.build) + [Starlight](https://starlight.astro.build), Tailwind CSS, and a few
React + shadcn/ui components.

## Develop

```bash
pnpm install
pnpm dev       # local dev server
pnpm build     # static build to ./dist
pnpm preview   # serve the build locally
```

## Where things are

| Path | What |
| --- | --- |
| `src/content/docs/*.mdx` | The four pages: overview, program, guide, roadmap. |
| `src/components/Overview.tsx` | React island on the landing page (the three-parts cards). |
| `src/components/ui/` | shadcn/ui primitives (card, badge). |
| `src/styles/global.css` | Theme: slate gray scale + a teal accent, light and dark. |
| `astro.config.mjs` | Starlight config: title, sidebar, integrations. |

Deploys as a static site (`./dist`) on Vercel.
