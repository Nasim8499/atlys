"use client";

import { useMemo, useState } from "react";
import { PickerPanel } from "@/components/picker";
import { useVisa } from "@/components/visa-provider";
import { PASSPORTS } from "@/lib/data";
import {
  ArrowRight,
  ChevronDown,
  Flag,
  Logo,
  Menu,
  TrustStar,
  ChevronRight,
  Close,
} from "@/components/ui";

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header
      id="express-nav"
      className="sticky top-0 z-30 border-b border-[#EEEEF2] bg-white"
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 pt-2.5 pb-3 lg:px-20 lg:py-4">
        <div className="flex items-center gap-3 lg:gap-4">
          <a href="/" aria-label="Atlys home" className="text-[#1C1C1E]">
            <Logo className="h-7 w-[60px] lg:h-[31px] lg:w-[66px]" />
          </a>
        </div>
        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          <a href="#popular-routes" className="text-sm font-medium text-[#3A3A3C] hover:text-[#1C1C1E]">
            Destinations
          </a>
          <a href="#how-it-works" className="text-sm font-medium text-[#3A3A3C] hover:text-[#1C1C1E]">
            How it works
          </a>
          <a href="#express-faq" className="text-sm font-medium text-[#3A3A3C] hover:text-[#1C1C1E]">
            FAQ
          </a>
        </nav>
        <div className="relative flex items-center gap-2.5 lg:gap-3">
          <span className="flex items-center gap-1.5 rounded-[20px] border border-[#E5E5EA] py-[5px] pr-2.5 pl-1.5 lg:gap-2 lg:py-1.5 lg:pr-3 lg:pl-2">
            <Flag code="US" className="size-[18px] lg:size-5" />
            <span className="text-xs font-semibold text-[#1C1C1E] lg:hidden">$</span>
            <span className="hidden text-[13px] font-medium text-[#3A3A3C] lg:inline">EN · USD $</span>
            <ChevronDown width={12} height={12} className="text-[#8E8E93]" />
          </span>
          <a
            href="#popular-routes"
            className="hidden rounded-[20px] bg-[#1C1C1E] px-4 py-[9px] text-[13px] font-semibold text-white lg:block"
          >
            Get a visa
          </a>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="flex size-6 items-center justify-center text-[#1C1C1E] lg:hidden"
          >
            {open ? <Close width={18} height={18} /> : <Menu />}
          </button>
          {open && (
            <>
              <button
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="fixed inset-0 z-20 cursor-default lg:hidden"
              />
              <div className="anim-pop absolute top-9 right-0 z-30 w-[220px] rounded-[14px] border border-[#EEEEF2] bg-white p-2 shadow-[0px_16px_36px_-6px_rgba(0,0,0,0.18)] lg:hidden">
                {[
                  ["Destinations", "#popular-routes"],
                  ["How it works", "#how-it-works"],
                  ["FAQ", "#express-faq"],
                ].map(([l, h]) => (
                  <a
                    key={h}
                    href={h}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-[10px] px-3 py-2.5 text-sm font-medium text-[#1C1C1E] active:bg-[#F7F7F9]"
                  >
                    {l}
                    <ChevronRight width={14} height={14} className="text-[#AEAEB2]" />
                  </a>
                ))}
                <a
                  href="#popular-routes"
                  onClick={() => setOpen(false)}
                  className="mt-1 block rounded-[10px] bg-[#1C1C1E] px-3 py-2.5 text-center text-sm font-semibold text-white"
                >
                  Get a visa
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

const triggerCls =
  "flex w-full items-center gap-3 rounded-xl bg-[#F7F7F9] py-2.5 pr-3.5 pl-3 text-left focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none lg:rounded-[14px] lg:bg-transparent lg:px-4 lg:hover:bg-[#F7F7F9]";

export function Hero() {
  const { destinations, openVisa } = useVisa();
  const [passport, setPassport] = useState("US");
  const [dest, setDest] = useState("");
  const [menu, setMenu] = useState<"passport" | "dest" | null>(null);

  const passportOpts = useMemo(
    () => PASSPORTS.map((p) => ({ value: p.code, label: p.name, flag: p.code })),
    [],
  );
  const destOpts = useMemo(
    () =>
      destinations.map((d) => ({
        value: d.code,
        label: d.name,
        flag: d.code,
        hint: `$${d.fee}`,
      })),
    [destinations],
  );

  const passportName = PASSPORTS.find((p) => p.code === passport)?.name ?? "";
  const destName = destinations.find((d) => d.code === dest)?.name;
  const bgCode = dest || "JP";
  const bg = (w: number) =>
    `https://media.atlys.com/f_webp,w_${w}/b2c/Home%20page/country-bg-gradient/${bgCode}.avif?q=60&v=1`;

  return (
    <section id="express-hero" className="relative bg-[#0C1020]">
      <div className="absolute inset-x-0 top-0 h-[420px] overflow-hidden lg:inset-y-0 lg:left-auto lg:h-auto lg:w-[760px]">
        <picture>
          <source
            media="(min-width: 1024px)"
            srcSet={`${bg(1200)} 1200w, ${bg(1600)} 1600w`}
            sizes="760px"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={bgCode}
            src={bg(800)}
            alt=""
            className="anim-fade h-full w-full object-cover"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <div
          className="absolute inset-0 lg:hidden"
          style={{
            background:
              "linear-gradient(to bottom, rgba(12,16,32,0.55) 0%, rgba(12,16,32,0.92) 55%, #0C1020 100%)",
          }}
        />
        <div
          className="absolute inset-0 hidden lg:block"
          style={{
            background:
              "linear-gradient(to right, #0C1020 0%, rgba(12,16,32,0.55) 45%, rgba(12,16,32,0.15) 100%)",
          }}
        />
      </div>
      <div
        className="absolute inset-0 hidden lg:block"
        style={{
          background:
            "linear-gradient(to bottom, rgba(12,16,32,0) 0%, rgba(12,16,32,0) 55%, rgba(12,16,32,0.9) 100%)",
        }}
      />

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[18px] px-5 py-9 lg:gap-6 lg:px-20 lg:pt-24 lg:pb-[72px]">
        <span className="flex items-center gap-1.5 rounded-[20px] border border-white/20 bg-white/[0.12] py-[5px] pr-3 pl-[5px] lg:gap-2 lg:border-white/[0.18] lg:bg-white/10 lg:py-1.5 lg:pr-3.5 lg:pl-1.5">
          <Flag code={passport} className="size-4 lg:size-[18px]" />
          <span className="text-[11px] font-semibold text-white lg:text-xs lg:whitespace-pre">
            <span className="lg:hidden">
              {passportName.replace("United States", "American")} passports · 120+ destinations
            </span>
            <span className="hidden lg:inline">
              Visas for {passport === "US" ? "American" : passportName} passport holders &amp; residents{"  ·  "}120+ destinations
            </span>
          </span>
        </span>

        <h1 className="text-[40px] leading-[1.04] font-bold tracking-[-1px] text-white lg:text-[64px] lg:tracking-[-1.6px]">
          Your visa. On time. Always.
        </h1>
        <p className="text-[15px] leading-[1.5] text-white/[0.82] lg:max-w-[680px] lg:text-[19px] lg:leading-[1.45]">
          <span className="lg:hidden">
            Tell us your passport and destination. We show the exact visa, fee and delivery date.
          </span>
          <span className="hidden lg:inline">
            Tell us your passport and destination. We show the exact visa you need, the fee, and the date you’ll have it by.
          </span>
        </p>

        <form
          role="search"
          id="hero-route-selector"
          onSubmit={(e) => {
            e.preventDefault();
            if (dest) openVisa(passport, dest);
          }}
          className="relative flex w-full flex-col gap-1 rounded-[18px] bg-white p-2 shadow-[0px_16px_36px_-6px_rgba(0,0,0,0.28)] lg:max-w-[960px] lg:flex-row lg:items-center lg:gap-0 lg:rounded-brand lg:shadow-[0px_24px_48px_-8px_rgba(0,0,0,0.28)]"
        >
          <div className="relative lg:flex-1">
            <button
              type="button"
              aria-haspopup="listbox"
              aria-expanded={menu === "passport"}
              onClick={() => setMenu(menu === "passport" ? null : "passport")}
              className={triggerCls}
            >
              <Flag code={passport} className="size-[30px] lg:size-8" />
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-[11px] font-medium text-[#6E6E73] lg:text-xs">Passport</span>
                <span className="truncate text-base font-semibold text-[#1C1C1E] lg:text-[17px]">
                  {passportName}
                </span>
              </span>
              <ChevronDown className="shrink-0 text-[#8E8E93]" />
            </button>
            {menu === "passport" && (
              <PickerPanel
                title="Your passport"
                options={passportOpts}
                value={passport}
                onSelect={setPassport}
                onClose={() => setMenu(null)}
                searchable
              />
            )}
          </div>
          <span className="hidden h-10 w-px shrink-0 bg-[#E5E5EA] lg:block" aria-hidden />
          <div className="relative lg:flex-1">
            <button
              type="button"
              aria-haspopup="listbox"
              aria-expanded={menu === "dest"}
              onClick={() => setMenu(menu === "dest" ? null : "dest")}
              className={triggerCls}
            >
              {dest ? (
                <Flag code={dest} className="size-[30px] lg:size-8" />
              ) : (
                <span className="relative size-[30px] shrink-0 overflow-hidden rounded-full bg-[#E5E5EA] lg:size-8" />
              )}
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-[11px] font-medium text-[#6E6E73] lg:text-xs">Traveling to</span>
                <span
                  className={`truncate text-base font-semibold lg:text-[17px] ${
                    dest ? "text-[#1C1C1E]" : "text-[#6E6E73]"
                  }`}
                >
                  {destName ?? "Select a destination"}
                </span>
              </span>
              <ChevronDown className="shrink-0 text-[#8E8E93]" />
            </button>
            {menu === "dest" && (
              <PickerPanel
                title="Traveling to"
                options={destOpts}
                value={dest}
                onSelect={setDest}
                onClose={() => setMenu(null)}
                searchable
                alignRight
              />
            )}
          </div>
          <button
            type="submit"
            disabled={!dest}
            className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-primary py-4 text-[15px] font-semibold text-white transition-opacity active:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 lg:w-auto lg:shrink-0 lg:rounded-[14px] lg:px-6 lg:py-5 lg:text-base"
          >
            Check visa requirements
            <ArrowRight />
          </button>
        </form>

        <div className="flex flex-col gap-[18px] lg:flex-row lg:items-center lg:gap-8">
          <ul className="order-2 flex items-center gap-4 lg:order-1 lg:gap-8">
            {["DATE BEFORE YOU PAY", "LIVE TRACKING", "LOWEST PRICES"].map((t) => (
              <li key={t} className="flex items-center gap-1.5 lg:gap-2">
                <span className="size-[5px] rounded-full bg-[#B165FD] lg:size-1.5" aria-hidden />
                <span className="text-[9px] font-bold tracking-[0.54px] text-white lg:text-xs lg:tracking-[0.96px]">
                  {t}
                </span>
              </li>
            ))}
          </ul>
          <span className="hidden h-4 w-px bg-white/25 lg:order-2 lg:block" aria-hidden />
          <a
            href="https://www.trustpilot.com/review/atlys.com"
            target="_blank"
            rel="noopener noreferrer"
            className="order-1 flex items-center gap-2 lg:order-3"
          >
            <span className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
              {[0, 1, 2, 3, 4].map((i) => (
                <TrustStar key={i} />
              ))}
            </span>
            <span className="text-[11px] font-semibold text-white lg:text-[13px] lg:whitespace-pre">
              <span className="lg:hidden">Excellent 4.6 · 20K+ reviews</span>
              <span className="hidden lg:inline">Excellent  4.6  ·  20K+ reviews on Trustpilot</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
