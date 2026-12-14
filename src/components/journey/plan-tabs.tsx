"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import type { Tier } from "@/content/catalog/types";

export type PlanTab = {
  tier: Tier;
  label: string;
  name: string;
  length: string;
};

/** Events that keep the day-plan tabs and the tier panel on the same comfort level. */
export const PLAN_EVENT = "tm:plan-tier";
export const PANEL_EVENT = "tm:panel-tier";

/**
 * One day plan per comfort level, for journeys whose tiers differ in length (P21). Every plan is in the
 * HTML; the tabs only show one. Opens on ?tier= when a tier page linked here, and follows the tier panel.
 */
export function PlanTabs({
  tabs,
  panels,
  tools,
}: {
  tabs: PlanTab[];
  panels: ReactNode[];
  tools?: ReactNode;
}) {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("tier");
    const i = tabs.findIndex((t) => t.tier === fromUrl);
    if (i >= 0) setActive(i);
    const follow = (e: Event) => {
      const k = tabs.findIndex(
        (t) => t.tier === (e as CustomEvent<Tier>).detail,
      );
      if (k >= 0) setActive(k);
    };
    window.addEventListener(PANEL_EVENT, follow);
    return () => window.removeEventListener(PANEL_EVENT, follow);
  }, [tabs]);

  function choose(i: number, focus = false) {
    setActive(i);
    if (focus) buttons.current[i]?.focus();
    window.dispatchEvent(new CustomEvent(PLAN_EVENT, { detail: tabs[i].tier }));
  }

  function onKey(e: KeyboardEvent) {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    choose((active + step + tabs.length) % tabs.length, true);
  }

  return (
    <div className="plan-tabs-wrap">
      <div className="plan-tabs-row">
        <div
          className="plan-tabs"
          role="tablist"
          aria-label="Day plan for each comfort level"
          onKeyDown={onKey}
        >
          {tabs.map((t, i) => (
            <button
              key={t.tier}
              ref={(el) => {
                buttons.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`plan-tab-${t.tier}`}
              aria-selected={i === active}
              aria-controls={`plan-${t.tier}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => choose(i)}
            >
              <strong>{t.label}</strong>
              <span>{t.length}</span>
            </button>
          ))}
        </div>
        {tools}
      </div>
      {panels.map((panel, i) => (
        <div
          key={tabs[i].tier}
          role="tabpanel"
          id={`plan-${tabs[i].tier}`}
          aria-labelledby={`plan-tab-${tabs[i].tier}`}
          hidden={i !== active}
        >
          <p className="plan-name">{tabs[i].name}</p>
          {panel}
        </div>
      ))}
    </div>
  );
}
