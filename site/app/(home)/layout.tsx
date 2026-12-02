import { BadgesDemo } from "../../components/demos/badges-demo";
import { BusyFocusDemo } from "../../components/demos/busy-focus-demo";
import { ConfirmDemo } from "../../components/demos/confirm-demo";
import { ErrorDemo } from "../../components/demos/error-demo";
import { SettingsDemo } from "../../components/demos/settings-demo";
import { SidebarDemo } from "../../components/demos/sidebar-demo";
import { LogsDemo, SystemDemo } from "../../components/demos/system-demo";
import { DemoFrame } from "../../components/demo-frame";
import { Hero } from "../../components/hero";
import { PaletteSwitch } from "../../components/palette-switch";

/**
 * The home page, as a layout. The page segment (page.tsx) is only the orders
 * demo: a page change in its Pagination re-renders the page segment, and Next
 * scrolls to that segment's top. With the hero in the page, "Next page" would
 * land on the hero instead of the list. (Filters, search and sort keep their
 * place: they pass scroll: false.)
 */
export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <main>
      <Hero />

      <section id="examples" aria-label="Live examples" className="scroll-mt-14">
        <div className="sticky top-14 z-30 border-y border-(--line) bg-(--surface)/90 backdrop-blur">
          <div className="mx-auto flex max-w-300 flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-8">
            <p className="text-[13px] text-(--ink-2)">
              <span className="font-medium text-(--ink)">Live examples.</span>{" "}
              <span className="max-sm:hidden">Same components, another app&apos;s colours.</span>
            </p>
            <PaletteSwitch />
          </div>
        </div>

        <div className="mx-auto max-w-300 px-4 sm:px-8">
          <DemoFrame
            id="orders"
            eyebrow="01 · List page"
            title="A whole admin list, state in the URL"
            importLine={`import { SearchBox, FilterTabs, SortTh, Pagination } from "@facilitra/admin-kit/list-controls"`}
            description={
              <>
                <p>
                  Page header, stat tiles, search, filter tabs, sortable columns, pagination, row
                  selection and the bulk action bar. Search, filter and sort write to the URL, so a
                  reload or a shared link opens the same list.
                </p>
                <p className="mt-3">
                  Select a few rows and mark them paid: failed orders fail, and the toast says how
                  many went through. Changes last until you reload.
                </p>
              </>
            }
          >
            {children}
          </DemoFrame>

          <DemoFrame
            id="confirm"
            eyebrow="02 · Confirm"
            title="Confirm dialogs that name the action"
            importLine={`import { useConfirm } from "@facilitra/admin-kit/confirm"`}
            description="useConfirm() returns a promise. Danger actions can require a typed word, or a reason that comes back in the result. Built on the native <dialog>, so focus is trapped and Escape cancels."
          >
            <ConfirmDemo />
          </DemoFrame>

          <DemoFrame
            id="badges"
            eyebrow="03 · Status"
            title="One pill for every status"
            importLine={`import { StatusBadge } from "@facilitra/admin-kit/status-badge"`}
            description="Pass the raw value and the page's tones map: the label and colour follow. Statuses use Tailwind's own palette, except brand, which follows the app's accent."
          >
            <BadgesDemo />
          </DemoFrame>

          <DemoFrame
            id="sidebar"
            eyebrow="04 · Navigation"
            title="A sidebar that becomes a drawer"
            importLine={`import { Sidebar } from "@facilitra/admin-kit/sidebar"`}
            description="Groups, badges and the active item from the current path. Narrow the window to see the top bar and drawer; Escape closes it."
          >
            <SidebarDemo />
          </DemoFrame>

          <DemoFrame
            id="settings"
            eyebrow="05 · Settings"
            title="Settings pages, danger zone included"
            importLine={`import { Section, SettingsList, Setting } from "@facilitra/admin-kit/section"`}
            description="What each setting does on the left, the control on the right. The danger tone uses the app's own danger colour, not the status red."
          >
            <SettingsDemo />
          </DemoFrame>

          <DemoFrame
            id="error"
            eyebrow="06 · Errors"
            title="Could not load is not the same as empty"
            importLine={`import { ErrorState } from "@facilitra/admin-kit/error-state"`}
            description="When data fails to load, the page says so and offers a retry. It never looks like a list with no rows."
          >
            <ErrorDemo />
          </DemoFrame>

          <DemoFrame
            id="busy"
            eyebrow="07 · Keyboard"
            title="Busy buttons that keep the keyboard's place"
            importLine={`import { busyProps } from "@facilitra/admin-kit/busy"`}
            description="A disabled button drops focus to the top of the page. busyProps keeps it focusable and announced as unavailable, and nextFocusTarget picks where focus goes when its row leaves."
          >
            <BusyFocusDemo />
          </DemoFrame>

          <DemoFrame
            id="system"
            eyebrow="08 · System"
            title="The System page, without copying it"
            importLine={`import { SystemHealthPanel, CacheHealthPanel, PurgeCacheButton } from "@facilitra/admin-kit/system"`}
            description={
              <>
                <p>
                  The health check reads the app&apos;s <code>/api/health</code>, and a degraded
                  app&apos;s 503 still shows which dependency failed. The cache panel and the purge
                  button take the app&apos;s server actions as props.
                </p>
                <p className="mt-3">
                  Purging asks first: the site is slower until its caches fill again.
                </p>
              </>
            }
          >
            <SystemDemo />
          </DemoFrame>

          <DemoFrame
            id="logs"
            eyebrow="09 · Logs"
            title="Pod logs from Loki, newest first"
            importLine={`import { LogViewer } from "@facilitra/admin-kit/log-viewer"`}
            description="Level and time range by default; an app adds its own filters, each sent to its endpoint as a query param. It refreshes every 30 seconds while the tab is visible, and errors and warnings take the status colours."
          >
            <LogsDemo />
          </DemoFrame>
        </div>
      </section>
    </main>
  );
}
