"use client";

import { useMemo, useState } from "react";
import { PickerPanel } from "@/components/picker";
import { useVisa } from "@/components/visa-provider";
import {
  DELIVERY_FILTERS,
  DOC_FILTERS,
  TRAVEL_FILTERS,
  TYPE_FILTERS,
  type Destination,
} from "@/lib/data";
import { ArrowRight, ChevronDown, Flag } from "@/components/ui";

const COLLAPSED = 12;

type FilterKey = "delivery" | "type" | "docs" | "travel";

export function PopularRoutes({ total }: { total: number }) {
  const { destinations, openVisa } = useVisa();
  const [expanded, setExpanded] = useState(false);
  const [f, setF] = useState({ delivery: "any", type: "all", docs: "any", travel: "any" });
  const [menu, setMenu] = useState<FilterKey | null>(null);

  const filtered = useMemo(() => {
    const maxH = DELIVERY_FILTERS.find((d) => d.value === f.delivery)?.max ?? Infinity;
    const travelDays = TRAVEL_FILTERS.find((d) => d.value === f.travel)?.days ?? Infinity;
    return destinations.filter(
      (d) =>
        d.etaHours <= maxH &&
        (f.type === "all" || d.visaType === f.type) &&
        (f.docs === "any" || d.docs === f.docs) &&
        d.etaHours / 24 <= travelDays,
    );
  }, [destinations, f]);

  const visible = expanded ? filtered : filtered.slice(0, COLLAPSED);
  const set = (k: FilterKey) => (v: string) => setF((p) => ({ ...p, [k]: v }));

  const pills: {
    key: FilterKey;
    label: string;
    color: string;
    opts: { value: string; label: string }[];
  }[] = [
    { key: "delivery", label: "Visa delivery:", color: "#22C55E", opts: DELIVERY_FILTERS },
    { key: "type", label: "Type:", color: "#5057EA", opts: TYPE_FILTERS },
    { key: "docs", label: "Documents:", color: "#F59E0B", opts: DOC_FILTERS },
    { key: "travel", label: "Travel dates:", color: "#EC4899", opts: TRAVEL_FILTERS },
  ];

  const seeAll = (
    <>
      {expanded ? "Show fewer" : `See all ${total} destinations`}
      <ArrowRight className={expanded ? "-rotate-90" : "rotate-0"} />
    </>
  );

  return (
    <section id="popular-routes" className="scroll-mt-16 bg-white py-12 lg:py-[88px]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-5 lg:gap-8 lg:px-20">
        <div className="flex items-end justify-between gap-6 px-5 lg:px-0">
          <div className="flex flex-col gap-2 lg:gap-2.5">
            <h2 className="text-[26px] leading-[1.12] font-bold tracking-[-0.52px] text-[#1C1C1E] lg:text-[34px] lg:leading-[1.1] lg:tracking-[-0.68px]">
              Popular from the United States
            </h2>
            <p className="text-sm leading-[1.5] text-[#6E6E73] lg:text-base">
              <span className="lg:hidden">Live delivery dates and fees in USD.</span>
              <span className="hidden lg:inline">
                Live delivery dates and fees for American passport holders. Prices in USD, no hidden charges.
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            className="hidden shrink-0 items-center gap-2 pb-1 text-sm font-semibold whitespace-nowrap text-primary lg:flex"
          >
            {seeAll}
          </button>
        </div>

        {/* Desktop filter pill */}
        <div className="relative hidden flex-col gap-3 lg:flex">
          <div className="flex w-max items-center rounded-[40px] bg-white p-2 shadow-[0px_8px_24px_0px_rgba(0,0,0,0.08)]">
            {pills.map((p, i) => {
              const cur = p.opts.find((o) => o.value === f[p.key])?.label;
              return (
                <div key={p.key} className="relative flex items-center">
                  {i > 0 && <span className="h-7 w-px bg-[#E5E5EA]" aria-hidden />}
                  <button
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded={menu === p.key}
                    onClick={() => setMenu(menu === p.key ? null : p.key)}
                    className="flex items-center gap-2.5 rounded-full py-2 pr-4 pl-3 text-left hover:bg-[#F7F7F9] focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                  >
                    <span
                      className="flex size-7 shrink-0 items-center justify-center rounded-full"
                      style={{ backgroundColor: p.color }}
                      aria-hidden
                    >
                      <span className="size-[9.8px] rounded-full bg-white" />
                    </span>
                    <span className="flex flex-col gap-0.5">
                      <span className="text-[11px] font-medium text-[#6E6E73]">{p.label}</span>
                      <span className="flex items-center gap-1.5 text-[13px] font-semibold whitespace-nowrap text-[#1C1C1E]">
                        {cur}
                        <ChevronDown width={12} height={12} className="text-[#8E8E93]" />
                      </span>
                    </span>
                  </button>
                  {menu === p.key && (
                    <PickerPanel
                      title={p.label.replace(":", "")}
                      options={p.opts}
                      value={f[p.key]}
                      onSelect={set(p.key)}
                      onClose={() => setMenu(null)}
                      widthClass="lg:w-[240px]"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile type chips */}
        <div className="no-scrollbar -mt-1 flex gap-2 overflow-x-auto px-5 lg:hidden">
          {TYPE_FILTERS.map((t) => {
            const on = f.type === t.value;
            return (
              <button
                key={t.value}
                type="button"
                onClick={() => set("type")(t.value)}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition-colors ${
                  on
                    ? "border-[#1C1C1E] bg-[#1C1C1E] text-white"
                    : "border-[#E5E5EA] bg-white text-[#3A3A3C]"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="mx-5 rounded-2xl bg-[#F7F7F9] px-5 py-10 text-center lg:mx-0">
            <p className="text-[15px] font-semibold">No destinations match those filters</p>
            <button
              onClick={() => setF({ delivery: "any", type: "all", docs: "any", travel: "any" })}
              className="mt-2 text-sm font-semibold text-primary"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <ul
            id="popular-routes-list"
            className={
              expanded
                ? "grid grid-cols-2 gap-3 px-5 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5 lg:px-0"
                : "no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-1 lg:grid lg:grid-cols-6 lg:gap-5 lg:overflow-visible lg:px-0"
            }
          >
            {visible.map((d, i) => (
              <RouteCard
                key={d.code}
                d={d}
                expanded={expanded}
                priority={i < 4}
                onOpen={() => openVisa("US", d.code)}
              />
            ))}
          </ul>
        )}

        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          className="flex items-center gap-1.5 px-5 text-sm font-semibold text-primary lg:hidden"
        >
          {seeAll}
        </button>
      </div>
    </section>
  );
}

function RouteCard({
  d,
  expanded,
  priority,
  onOpen,
}: {
  d: Destination;
  expanded: boolean;
  priority: boolean;
  onOpen: () => void;
}) {
  const img = (folder: string, w: number, ext = "avif") =>
    folder === "photo"
      ? `https://media.atlys.com/f_auto,w_${w}/b2c/Home%20page/version-3/images/${d.code}.${ext}?v=1`
      : `https://media.atlys.com/f_webp,w_${w}/b2c/Home%20page/country-bg-gradient/${d.code}.${ext}?q=60&v=1`;
  return (
    <li
      className={`flex shrink-0 snap-start flex-col gap-2.5 lg:w-auto lg:gap-3 ${
        expanded ? "w-auto" : "w-[164px]"
      }`}
    >
      <a
        href={`#visa-${d.code}`}
        onClick={(e) => {
          e.preventDefault();
          onOpen();
        }}
        aria-label={`${d.name} ${d.visaType} from $${d.fee}`}
        className="relative flex h-60 flex-col items-center justify-end gap-2 overflow-hidden rounded-[18px] px-3 pb-3 shadow-[0px_12px_28px_-6px_rgba(0,0,0,0.18)] transition-transform active:scale-[0.98] lg:h-[290px] lg:gap-2.5 lg:rounded-brand lg:px-3.5 lg:pb-3.5 lg:hover:-translate-y-0.5"
      >
        <span className="absolute inset-0 bg-[#1C1F33]" aria-hidden />
        {/* eslint-disable @next/next/no-img-element */}
        <img
          src={img("photo", 400)}
          srcSet={`${img("photo", 400)} 400w, ${img("photo", 600)} 600w`}
          sizes="(min-width: 1024px) 200px, 164px"
          alt=""
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <img
          src={img("grad", 400)}
          srcSet={`${img("grad", 400)} 400w, ${img("grad", 600)} 600w`}
          sizes="(min-width: 1024px) 200px, 164px"
          alt=""
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* eslint-enable @next/next/no-img-element */}
        <span
          className="absolute inset-0"
          aria-hidden
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.1) 35%, rgba(0,0,0,0.85) 100%)",
          }}
        />
        <Flag code={d.code} className="size-[22px] lg:size-6" />
        <span className="font-denton relative w-[140px] text-center text-sm leading-[1.2] font-medium tracking-[0.7px] text-white uppercase lg:w-[168px] lg:text-base lg:tracking-[0.8px]">
          {d.name}
        </span>
        <span className="relative h-px w-[140px] bg-white/20 lg:w-[168px]" aria-hidden />
        <dl className="relative flex w-full items-start justify-between text-white">
          {[
            ["TYPE", d.visaType],
            ["VALID", d.validity],
            ["FEES", `$${d.fee}`],
          ].map(([k, v]) => (
            <div key={k} className="flex flex-col gap-[3px] lg:gap-1">
              <dt className="text-[8px] font-bold tracking-[0.8px] opacity-60 lg:text-[9px] lg:tracking-[0.9px]">
                {k}
              </dt>
              <dd className="text-[10px] font-bold tracking-[0.4px] whitespace-nowrap lg:text-[11px] lg:tracking-[0.44px]">
                {v}
              </dd>
            </div>
          ))}
        </dl>
      </a>
      <p className="pl-1 text-[11px] lg:flex lg:flex-col lg:gap-0.5 lg:pl-1.5 lg:text-xs">
        <span className="font-medium text-[#6E6E73]">
          <span className="lg:hidden">Visa by </span>
          <span className="hidden lg:inline">Visa by</span>
        </span>
        <span className="font-bold text-[#1C1C1E] lg:text-[13px]">
          <span className="lg:hidden">{d.etaShort}</span>
          <span className="hidden lg:inline">{d.etaLong}</span>
        </span>
      </p>
    </li>
  );
}
