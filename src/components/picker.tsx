"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Flag, Search } from "@/components/ui";

export type Option = { value: string; label: string; flag?: string; hint?: string };

/**
 * Listbox panel: bottom-sheet on mobile, anchored dropdown on desktop.
 * The parent wrapper must be `relative`.
 */
export function PickerPanel({
  title,
  options,
  value,
  onSelect,
  onClose,
  searchable = false,
  widthClass = "lg:w-full",
  alignRight = false,
}: {
  title: string;
  options: Option[];
  value: string;
  onSelect: (v: string) => void;
  onClose: () => void;
  searchable?: boolean;
  widthClass?: string;
  alignRight?: boolean;
}) {
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const activeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    if (window.matchMedia("(min-width: 1024px)").matches) inputRef.current?.focus();
    activeRef.current?.scrollIntoView({ block: "center" });
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? options.filter((o) => o.label.toLowerCase().includes(s)) : options;
  }, [q, options]);

  return (
    <>
      <button
        aria-label="Close"
        onClick={onClose}
        className="anim-fade fixed inset-0 z-40 cursor-default bg-[#0C1020]/50 lg:bg-transparent"
      />
      <div
        role="listbox"
        aria-label={title}
        className={`anim-sheet fixed inset-x-0 bottom-0 z-50 flex max-h-[75dvh] flex-col rounded-t-[22px] bg-white text-[#1C1C1E] shadow-[0px_-12px_48px_rgba(0,0,0,0.25)] lg:absolute lg:inset-x-auto lg:top-full lg:bottom-auto lg:mt-2 lg:max-h-[340px] lg:rounded-2xl lg:border lg:border-[#EEEEF2] lg:shadow-[0px_16px_36px_-6px_rgba(0,0,0,0.22)] ${
          alignRight ? "lg:right-0" : "lg:left-0"
        } ${widthClass} lg:min-w-[220px]`}
      >
        <div className="flex justify-center pt-2.5 lg:hidden">
          <span className="h-1 w-10 rounded-full bg-[#D1D1D6]" />
        </div>
        <p className="px-5 pt-3 pb-2 text-[15px] font-bold lg:hidden">{title}</p>
        {searchable && (
          <div className="px-3 pb-2 lg:pt-3">
            <label className="flex items-center gap-2 rounded-xl bg-[#F2F2F7] px-3 py-2.5 text-[#8E8E93]">
              <Search />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search"
                className="w-full bg-transparent text-base text-[#1C1C1E] outline-none placeholder:text-[#8E8E93] lg:text-sm"
              />
            </label>
          </div>
        )}
        <div className="safe-bottom flex-1 overflow-y-auto overscroll-contain px-2 pt-1 lg:pb-2">
          {filtered.length === 0 && (
            <p className="px-3 py-6 text-center text-sm text-[#8E8E93]">No matches</p>
          )}
          {filtered.map((o) => {
            const active = o.value === value;
            return (
              <button
                key={o.value}
                ref={active ? activeRef : undefined}
                role="option"
                aria-selected={active}
                onClick={() => {
                  onSelect(o.value);
                  onClose();
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[15px] font-medium active:bg-[#F2F2F7] lg:text-sm lg:hover:bg-[#F7F7F9] ${
                  active ? "bg-[#F1F2FD] text-primary" : ""
                }`}
              >
                {o.flag && <Flag code={o.flag} className="size-6" />}
                <span className="flex-1 truncate">{o.label}</span>
                {o.hint && <span className="text-xs text-[#8E8E93]">{o.hint}</span>}
                {active && <Check className="text-primary" />}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
