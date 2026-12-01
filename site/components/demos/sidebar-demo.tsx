"use client";

import { BookOpen, LayoutDashboard, Settings, ShoppingBag } from "lucide-react";
import { Sidebar } from "@facilitra/admin-kit/sidebar";

export function SidebarDemo() {
  return (
    // translateZ(0) makes this box the containing block for the sidebar's
    // fixed drawer and backdrop, so on a phone they open inside the frame.
    // The aside is viewport-tall from lg up; h-full keeps its footer in view.
    <div className="relative flex h-[480px] flex-col overflow-hidden rounded-xl border border-ak-border-hover bg-ak-page [transform:translateZ(0)] lg:flex-row lg:[&>aside]:h-full">
      <Sidebar
        brand={<span className="font-semibold text-ak-heading">Northwind admin</span>}
        groups={[
          {
            items: [
              { href: "/", label: "Overview", icon: LayoutDashboard },
              { href: "/#orders", label: "Orders", icon: ShoppingBag, badge: 3 },
            ],
          },
          {
            label: "Manage",
            items: [
              { href: "/#settings", label: "Settings", icon: Settings },
              { href: "/docs/", label: "Docs", icon: BookOpen },
            ],
          },
        ]}
        footer={<p className="px-3 text-xs text-ak-label">demo@northwind.test</p>}
      />
      {/* Plain text, not PageHeader: one more <h1> on this page would only be filler. */}
      <div className="min-w-0 flex-1 p-6">
        <p className="text-2xl font-ak-title tracking-ak-title text-ak-heading">Overview</p>
        <p className="mt-1 text-sm text-ak-label">
          A column from lg up. Below it, a top bar whose menu opens a drawer.
        </p>
      </div>
    </div>
  );
}
