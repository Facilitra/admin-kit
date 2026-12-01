"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCheck, CircleDollarSign, CircleX, Clock, Package, Trash2 } from "lucide-react";
import { useBulkAction } from "@facilitra/admin-kit/actions";
import { BulkActionBar } from "@facilitra/admin-kit/bulk-action-bar";
import { useConfirm } from "@facilitra/admin-kit/confirm";
import { formatCurrency, formatDateTime, formatNumber } from "@facilitra/admin-kit/format";
import {
  FilterTabs,
  Pagination,
  RowCheckbox,
  SearchBox,
  SelectAllCheckbox,
  SortTh,
} from "@facilitra/admin-kit/list-controls";
import { PageHeader } from "@facilitra/admin-kit/page-header";
import { Stats } from "@facilitra/admin-kit/stats";
import { StatusBadge } from "@facilitra/admin-kit/status-badge";
import { EmptyState, Table, TableBody, TableHead, Th } from "@facilitra/admin-kit/table";
import type { Tone } from "@facilitra/admin-kit/tone";
import { fakeAction, ORDERS, PAGE_SIZE, queryOrders, type OrderStatus } from "../../lib/orders";
import { button } from "../demo-frame";

const TONES: Record<OrderStatus, Tone> = {
  paid: "success",
  pending: "warning",
  refunded: "neutral",
  failed: "danger",
};

// The empty selection. Never mutated: every update builds a new Set.
const NONE = new Set<string>();
const byId = new Map(ORDERS.map((o) => [o.id, o]));
const run = (id: string) => fakeAction(byId.get(id)!);

/** A whole admin list page. Its state is the URL, the way a server page would read searchParams. */
export function OrdersDemo() {
  const searchParams = useSearchParams();
  const { rows, total, page, totalPages, counts } = queryOrders(Object.fromEntries(searchParams));

  // A selection belongs to the list it was made in: a new search, filter, sort
  // or page starts empty, so a bulk action never reaches rows nobody can see.
  const query = searchParams.toString();
  const [selection, setSelection] = useState(() => ({ query, ids: new Set<string>() }));
  const selectedIds = selection.query === query ? selection.ids : NONE;
  const setSelectedIds = (update: (current: Set<string>) => Set<string>) =>
    setSelection((s) => ({ query, ids: update(s.query === query ? s.ids : NONE) }));
  const clearSelection = () => setSelection({ query, ids: new Set() });
  const bulk = useBulkAction({ selectedIds, clearSelection }, "order");
  const confirm = useConfirm();

  const pageIds = rows.map((r) => r.id);
  const allOnPage = pageIds.length > 0 && pageIds.every((id) => selectedIds.has(id));
  const someOnPage = pageIds.some((id) => selectedIds.has(id));

  function toggle(id: string) {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }

  function toggleAll() {
    setSelectedIds((current) => {
      const next = new Set(current);
      for (const id of pageIds) {
        if (allOnPage) next.delete(id);
        else next.add(id);
      }
      return next;
    });
  }

  async function deleteSelected() {
    const n = selectedIds.size;
    const ok = await confirm({
      title: `Delete ${n} order${n === 1 ? "" : "s"}?`,
      description: "A real page would remove them for good. This demo deletes nothing.",
      confirmLabel: n === 1 ? "Delete order" : "Delete orders",
      tone: "danger",
    });
    if (ok) bulk.run(run, "deleted");
  }

  return (
    <>
      <PageHeader
        title="Orders"
        description={`${formatNumber(total)} orders`}
        actions={<SearchBox placeholder="Search orders" />}
      />
      <Stats
        items={[
          { label: "Orders", value: formatNumber(counts.all), icon: Package },
          { label: "Paid", value: formatNumber(counts.paid), tone: "success", icon: CircleDollarSign },
          { label: "Pending", value: formatNumber(counts.pending), tone: "warning", icon: Clock },
          { label: "Failed", value: formatNumber(counts.failed), tone: "danger", icon: CircleX },
        ]}
      />
      <FilterTabs
        label="Filter orders by status"
        className="mb-4"
        options={[
          { value: "all", label: "All", count: counts.all },
          { value: "paid", label: "Paid", count: counts.paid },
          { value: "pending", label: "Pending", count: counts.pending },
          { value: "refunded", label: "Refunded", count: counts.refunded },
          { value: "failed", label: "Failed", count: counts.failed },
        ]}
      />

      {rows.length === 0 ? (
        <EmptyState
          title="No orders match"
          hint="Nothing matches this search and filter. Clear them to see every order."
          action={
            <Link href="/#orders" className={button.secondary}>
              Clear filters
            </Link>
          }
        />
      ) : (
        <Table caption="Orders">
          <TableHead>
            <SelectAllCheckbox
              checked={allOnPage}
              indeterminate={someOnPage && !allOnPage}
              onChange={toggleAll}
              itemNamePlural="orders"
            />
            <Th>Order</Th>
            <SortTh column="customer" label="Customer" firstOrder="asc" />
            <Th>Status</Th>
            <SortTh column="total" label="Total" alignRight />
            <SortTh column="createdAt" label="Placed" />
          </TableHead>
          <TableBody>
            {rows.map((o) => (
              <tr key={o.id}>
                <RowCheckbox
                  checked={selectedIds.has(o.id)}
                  onChange={() => toggle(o.id)}
                  label={`Select ${o.id}, ${o.customer}`}
                />
                <td className="px-4 py-3 font-mono text-xs whitespace-nowrap text-ak-label">{o.id}</td>
                <td className="px-4 py-3">
                  <div className="font-medium whitespace-nowrap text-ak-heading">{o.customer}</div>
                  <div className="text-xs text-ak-label">{o.email}</div>
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={o.status} tones={TONES} />
                </td>
                <td className="px-4 py-3 text-right whitespace-nowrap text-ak-heading tabular-nums">
                  {formatCurrency(o.total)}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-ak-label">{formatDateTime(o.createdAt)}</td>
              </tr>
            ))}
          </TableBody>
        </Table>
      )}

      <Pagination page={page} totalPages={totalPages} total={total} pageSize={PAGE_SIZE} />

      <BulkActionBar
        selectedCount={selectedIds.size}
        itemName="order"
        pending={bulk.pending}
        onClear={clearSelection}
        actions={[
          {
            key: "paid",
            label: "Mark paid",
            icon: CheckCheck,
            onClick: () => bulk.run(run, "marked paid"),
          },
          { key: "delete", label: "Delete", icon: Trash2, variant: "danger", onClick: deleteSelected },
        ]}
      />
    </>
  );
}
