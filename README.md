# EMG — Next.js website

Modern, component-based rebuild using Next.js, Tailwind CSS, Lucide icons and Convex.

## Local development

1. Install dependencies: `npm install`
2. Start Convex and follow its setup prompts: `npx convex dev`
3. Add `CMS_ADMIN_SECRET` to the Convex deployment: `npx convex env set CMS_ADMIN_SECRET your-secret`
4. Start the website: `npm run dev`
5. Open `/admin` to edit and publish the complete site content.

Without a Convex URL, the public website still runs using the polished default content in `lib/content.ts`.

## Structure

- `app/` — Next.js routes and global styles
- `components/` — reusable navigation and page sections
- `lib/content.ts` — typed default/fallback CMS content
- `convex/` — content schema, CMS operations and enquiry storage
- `public/images/` — migrated brand and portfolio assets
