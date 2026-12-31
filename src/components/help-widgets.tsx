"use client";

import { useEffect, useState } from "react";
import { useVisa } from "@/components/visa-provider";
import { Close, Video } from "@/components/ui";

/** Floating "Need help?" pill (bottom-right, like the native app's help bubble). */
export function HelpToast() {
  const { openHelp } = useVisa();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 2500);
    return () => clearTimeout(t);
  }, []);

  if (!show) return null;
  return (
    <div className="anim-pop fixed right-4 bottom-4 z-40 flex items-center rounded-full bg-[#1C1C1E] text-white shadow-[0px_12px_28px_-6px_rgba(0,0,0,0.4)] lg:right-6 lg:bottom-6">
      <button onClick={openHelp} className="flex items-center gap-2 py-2.5 pr-2 pl-3.5 text-[13px] font-semibold">
        <Video width={16} height={16} />
        Need help?
      </button>
      <button
        onClick={() => setShow(false)}
        aria-label="Dismiss"
        className="mr-1.5 flex size-6 items-center justify-center rounded-full text-white/60 hover:text-white"
      >
        <Close width={10} height={10} />
      </button>
    </div>
  );
}

export function ExpertButton({ className = "" }: { className?: string }) {
  const { openHelp } = useVisa();
  return (
    <button
      onClick={openHelp}
      className={`items-center gap-2.5 rounded-[14px] border-[1.5px] border-[#1C1C1E] px-5 py-3.5 text-[15px] font-semibold text-[#1C1C1E] active:bg-[#F2F2F7] ${className}`}
    >
      <Video />
      Talk to an expert
    </button>
  );
}
