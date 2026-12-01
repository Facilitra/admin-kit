"use client";

import { useState } from "react";
import { busyProps } from "@facilitra/admin-kit/busy";
import { Section, Setting, SettingsList } from "@facilitra/admin-kit/section";
import { button } from "../demo-frame";
import { useToast } from "../demo-providers";

export function SettingsDemo() {
  const toast = useToast();
  const [deleting, setDeleting] = useState(false);

  function deleteStore() {
    setDeleting(true);
    setTimeout(() => {
      setDeleting(false);
      toast.success("Nothing was deleted: this is a demo");
    }, 800);
  }

  return (
    <>
      <Section title="Notifications" description="What the team hears about, and where.">
        <SettingsList>
          <Setting title="New orders" description="Email the team when an order is paid.">
            <label className="flex items-center gap-2 text-sm text-ak-body">
              <input type="checkbox" defaultChecked className="size-4 accent-ak-accent" />
              Send an email
            </label>
          </Setting>
          <Setting title="Weekly digest" description="A Monday summary of last week's orders.">
            <select
              aria-label="Weekly digest"
              defaultValue="monday"
              className="rounded-lg border border-ak-border-input bg-ak-surface px-3 py-2 text-sm text-ak-heading"
            >
              <option value="monday">Every Monday</option>
              <option value="off">Off</option>
            </select>
          </Setting>
        </SettingsList>
      </Section>
      <Section title="Danger zone" tone="danger" description="Nothing here can be undone.">
        <SettingsList tone="danger">
          <Setting title="Delete the store" description="Removes every order and customer for good.">
            <button
              type="button"
              onClick={deleteStore}
              {...busyProps(deleting)}
              className={button.danger}
            >
              {deleting ? "Deleting…" : "Delete store"}
            </button>
          </Setting>
        </SettingsList>
      </Section>
    </>
  );
}
