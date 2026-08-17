import { LabSidebarNav } from "./sidebar-nav";

/**
 * Shell for the working surfaces — tokens and the component bench. The root
 * route redirects to `/tokens/color`, so this shell is also the project homepage.
 *
 * `(lab)` is a route group, so it adds no path segment — /tokens and /dev/button
 * keep their URLs.
 *
 * The sidebar navigation is interactive, while the shell stays a server layout.
 * On mobile, group selectors and the active group's links become two horizontal
 * rows so a long component list never pushes the page content below the fold.
 */
export default function LabLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-col md:flex-row">
      <aside className="shrink-0 border-b border-neutral-300 bg-neutral-100 md:sticky md:top-0 md:h-screen md:w-240 md:overflow-y-auto md:border-r md:border-b-0">
        <LabSidebarNav />
      </aside>

      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
