"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import type { Destination } from "@/lib/data";
import { PASSPORTS } from "@/lib/data";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Clock,
  Close,
  Flag,
  Refresh,
} from "@/components/ui";

type Ctx = {
  destinations: Destination[];
  openVisa: (passport: string, destination: string) => void;
  openHelp: () => void;
};

const VisaContext = createContext<Ctx | null>(null);

export function useVisa() {
  const c = useContext(VisaContext);
  if (!c) throw new Error("useVisa must be used inside VisaProvider");
  return c;
}

const TYPE_LABEL: Record<string, string> = {
  "E-VISA": "E-visa",
  ETA: "Electronic Travel Authorization",
  TDAC: "Digital arrival card",
  STICKER: "Sticker visa",
};

export function VisaProvider({
  destinations,
  children,
}: {
  destinations: Destination[];
  children: ReactNode;
}) {
  const [sel, setSel] = useState<{ passport: string; destination: string } | null>(
    null,
  );
  const [help, setHelp] = useState(false);

  const openVisa = useCallback(
    (passport: string, destination: string) => setSel({ passport, destination }),
    [],
  );
  const openHelp = useCallback(() => setHelp(true), []);

  const value = useMemo(
    () => ({ destinations, openVisa, openHelp }),
    [destinations, openVisa, openHelp],
  );

  const dest = sel ? destinations.find((d) => d.code === sel.destination) : null;

  return (
    <VisaContext.Provider value={value}>
      {children}
      {sel && dest && (
        <VisaSheet
          key={`${sel.passport}-${sel.destination}`}
          passport={sel.passport}
          dest={dest}
          onClose={() => setSel(null)}
        />
      )}
      {help && <HelpSheet onClose={() => setHelp(false)} />}
    </VisaContext.Provider>
  );
}

function useLockBody(onClose: () => void) {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);
}

function Shell({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  useLockBody(onClose);
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center lg:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <button
        aria-label="Close"
        onClick={onClose}
        className="anim-fade absolute inset-0 cursor-default bg-[#0C1020]/60 backdrop-blur-[2px]"
      />
      <div className="anim-sheet relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[24px] bg-white shadow-[0px_-12px_48px_rgba(0,0,0,0.25)] lg:max-w-[480px] lg:rounded-[24px]">
        <div className="flex justify-center pt-2.5 lg:hidden">
          <span className="h-1 w-10 rounded-full bg-[#D1D1D6]" />
        </div>
        <div className="flex items-center justify-between px-5 pt-3 pb-2 lg:pt-5">
          <h2 className="text-[17px] font-bold tracking-[-0.2px] text-[#1C1C1E]">
            {title}
          </h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="flex size-8 items-center justify-center rounded-full bg-[#F2F2F7] text-[#3A3A3C]"
          >
            <Close />
          </button>
        </div>
        <div className="safe-bottom flex-1 overflow-y-auto px-5 pt-1">
          {children}
        </div>
      </div>
    </div>
  );
}

function VisaSheet({
  passport,
  dest,
  onClose,
}: {
  passport: string;
  dest: Destination;
  onClose: () => void;
}) {
  const router = useRouter();
  const [step, setStep] = useState<"result" | "form">("result");
  const [travelers, setTravelers] = useState(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const passportName = PASSPORTS.find((p) => p.code === passport)?.name ?? passport;
  const noVisa = passport === dest.code;
  const total = dest.fee * travelers;

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          passport,
          destination: dest.code,
          fullName: fd.get("fullName"),
          email: fd.get("email"),
          travelers,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Something went wrong");
      router.push(`/track/${json.ref}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setBusy(false);
    }
  }

  return (
    <Shell
      title={noVisa ? "No visa needed" : step === "form" ? "Your details" : "Visa requirements"}
      onClose={onClose}
    >
      <div className="flex items-center gap-2.5 rounded-2xl bg-[#F7F7F9] p-3">
        <Flag code={passport} className="size-8" />
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-medium text-[#6E6E73]">Passport</p>
          <p className="truncate text-sm font-semibold text-[#1C1C1E]">{passportName}</p>
        </div>
        <ArrowRight className="shrink-0 text-[#AEAEB2]" />
        <Flag code={dest.code} className="size-8" />
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-medium text-[#6E6E73]">Traveling to</p>
          <p className="truncate text-sm font-semibold text-[#1C1C1E]">{dest.name}</p>
        </div>
      </div>

      {noVisa ? (
        <div className="py-6 text-center">
          <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#E8F8F0] text-[#0C9769]">
            <Check width={22} height={22} />
          </span>
          <p className="mt-3 text-[15px] font-semibold text-[#1C1C1E]">
            You’re a citizen of {dest.name}
          </p>
          <p className="mt-1 text-sm text-[#6E6E73]">
            Nothing to apply for — pack your bags. Pick another destination to check requirements.
          </p>
        </div>
      ) : step === "result" ? (
        <div className="pt-4 pb-1">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#EEF0FF] px-2.5 py-1 text-[10px] font-bold tracking-[0.6px] text-primary">
              {dest.visaType}
            </span>
            <span className="text-xs font-medium text-[#6E6E73]">
              {TYPE_LABEL[dest.visaType]}
            </span>
          </div>
          <h3 className="mt-2 text-[22px] leading-[1.15] font-bold tracking-[-0.44px] text-[#1C1C1E]">
            Yes, {passportName} passport holders need a visa for {dest.name}
          </h3>

          <dl className="mt-4 grid grid-cols-3 gap-2">
            {[
              ["Fee", `$${dest.fee}`],
              ["Valid", dest.validity],
              ["Visa by", dest.etaShort],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl border border-[#EEEEF2] p-3">
                <dt className="text-[10px] font-bold tracking-[0.8px] text-[#8E8E93] uppercase">
                  {k}
                </dt>
                <dd className="mt-1 text-[15px] font-bold text-[#1C1C1E]">{v}</dd>
              </div>
            ))}
          </dl>

          <ul className="mt-4 flex flex-col gap-2.5 text-[13px] text-[#3A3A3C]">
            <li className="flex items-center gap-2.5">
              <Clock width={16} height={16} className="text-primary" />
              Delivered by <b>{dest.etaLong}</b> (ET) — or our fee is refunded
            </li>
            <li className="flex items-center gap-2.5">
              <Refresh width={16} height={16} className="text-[#0C9769]" />
              Free re-application if denied
            </li>
            <li className="flex items-center gap-2.5">
              <Check width={16} height={16} className="text-[#F59E0B]" />
              {dest.docs === "only_passport"
                ? "Only your passport and a photo needed"
                : "Passport, photo and a few supporting documents"}
            </li>
          </ul>

          <div className="mt-5 flex items-center justify-between rounded-2xl bg-[#F7F7F9] p-3">
            <div>
              <p className="text-sm font-semibold text-[#1C1C1E]">Travelers</p>
              <p className="text-[11px] text-[#6E6E73]">One payment, one delivery date</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Remove traveler"
                disabled={travelers <= 1}
                onClick={() => setTravelers((t) => Math.max(1, t - 1))}
                className="flex size-9 items-center justify-center rounded-full border border-[#E5E5EA] bg-white text-lg font-semibold disabled:opacity-40"
              >
                −
              </button>
              <span className="w-4 text-center text-[15px] font-bold tabular-nums">{travelers}</span>
              <button
                type="button"
                aria-label="Add traveler"
                disabled={travelers >= 9}
                onClick={() => setTravelers((t) => Math.min(9, t + 1))}
                className="flex size-9 items-center justify-center rounded-full border border-[#E5E5EA] bg-white text-lg font-semibold disabled:opacity-40"
              >
                +
              </button>
            </div>
          </div>

          <button
            onClick={() => setStep("form")}
            className="mt-4 flex w-full items-center justify-between rounded-[14px] bg-primary px-5 py-4 text-[15px] font-semibold text-white active:opacity-90"
          >
            <span>Start application</span>
            <span className="flex items-center gap-2">
              ${total}
              <ChevronRight />
            </span>
          </button>
        </div>
      ) : (
        <form onSubmit={submit} className="flex flex-col gap-3.5 pt-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-[#3A3A3C]">Full name (as on passport)</span>
            <input
              name="fullName"
              required
              minLength={2}
              autoComplete="name"
              placeholder="Jane Doe"
              className="rounded-xl border border-[#E5E5EA] bg-white px-3.5 py-3 text-base outline-none placeholder:text-[#AEAEB2] focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-[#3A3A3C]">Email</span>
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              inputMode="email"
              placeholder="you@example.com"
              className="rounded-xl border border-[#E5E5EA] bg-white px-3.5 py-3 text-base outline-none placeholder:text-[#AEAEB2] focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </label>
          <div className="flex items-center justify-between rounded-xl bg-[#F7F7F9] px-3.5 py-3 text-sm">
            <span className="text-[#6E6E73]">
              {dest.name} {dest.visaType.toLowerCase()} × {travelers}
            </span>
            <span className="font-bold text-[#1C1C1E]">${total}</span>
          </div>
          {error && (
            <p className="rounded-lg bg-[#FDECEC] px-3 py-2 text-[13px] text-[#C81E1E]">{error}</p>
          )}
          <div className="flex gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => setStep("result")}
              className="rounded-[14px] border border-[#E5E5EA] px-5 py-4 text-[15px] font-semibold text-[#1C1C1E]"
            >
              Back
            </button>
            <button
              type="submit"
              disabled={busy}
              className="flex-1 rounded-[14px] bg-primary py-4 text-[15px] font-semibold text-white disabled:opacity-60"
            >
              {busy ? "Creating…" : "Create application"}
            </button>
          </div>
          <p className="pb-1 text-center text-[11px] text-[#8E8E93]">
            You only pay once your documents are verified. Late visa? Full refund.
          </p>
        </form>
      )}
    </Shell>
  );
}

function HelpSheet({ onClose }: { onClose: () => void }) {
  return (
    <Shell title="Need help?" onClose={onClose}>
      <div className="pt-2 pb-2">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-[#EEF0FF] text-primary">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
            <path
              d="M16.9 13.23l.14.1c1.08.81 1.62 1.21 2.07 1.2.39 0 .76-.19 1-.5.28-.35.28-1.03.28-2.37V9.57c0-1.34 0-2.02-.28-2.37a1.3 1.3 0 0 0-1-.5c-.45-.01-.99.4-2.07 1.2l-.14.11v5.22ZM8.19 18.46h1.74c2.44 0 3.66 0 4.59-.48a4.4 4.4 0 0 0 1.9-1.9c.48-.93.48-2.15.48-4.59V9.75c0-2.44 0-3.66-.48-4.59a4.4 4.4 0 0 0-1.9-1.9c-.93-.48-2.15-.48-4.59-.48H8.2c-2.44 0-3.66 0-4.59.48a4.4 4.4 0 0 0-1.9 1.9c-.48.93-.48 2.15-.48 4.59v1.74c0 2.44 0 3.66.48 4.59a4.4 4.4 0 0 0 1.9 1.9c.93.48 2.15.48 4.59.48Z"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <h3 className="mt-3 text-xl font-bold tracking-[-0.3px] text-[#1C1C1E]">Live Video Call</h3>
        <p className="mt-1.5 text-sm leading-[1.5] text-[#6E6E73]">
          Join a live video call with our expert to get help with your visa application.
        </p>
        <a
          href="mailto:support@atlys.com?subject=Live%20video%20call%20request"
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-[14px] bg-primary py-4 text-[15px] font-semibold text-white"
        >
          Start Live Video Call
        </a>
        <p className="mt-3 text-center text-[11px] text-[#8E8E93]">
          Human support on chat &amp; call · 24 × 7
        </p>
      </div>
    </Shell>
  );
}
