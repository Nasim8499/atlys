import type { ReactNode } from "react";
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Flag,
  Logo,
  MapPin,
  Radar,
  Refresh,
  Tag,
  TrustStar,
  Upload,
  Video,
} from "@/components/ui";

const H2 =
  "text-[26px] leading-[1.12] font-bold tracking-[-0.52px] lg:text-[34px] lg:leading-[1.1] lg:tracking-[-0.68px]";

export function TrustStrip() {
  const items: { v: string; m: string; d: string; hideMobile?: boolean }[] = [
    { v: "98.9%", m: "approved", d: "visas approved" },
    { v: "1M+", m: "visas on time", d: "visas delivered on time" },
    { v: "20K+", m: "reviews · 4.6 ★", d: "reviews · 4.6 on Trustpilot" },
    { v: "ISO 27001", m: "", d: "certified · GDPR compliant", hideMobile: true },
    { v: "24 × 7", m: "human support", d: "human support, on chat & call" },
  ];
  return (
    <section
      id="trust-strip"
      aria-label="Atlys in numbers"
      className="border-b border-[#EEEEF2] bg-[#F7F7F9]"
    >
      <dl className="mx-auto grid w-full max-w-[1440px] grid-cols-2 gap-3 px-5 py-5 lg:flex lg:items-center lg:justify-between lg:gap-6 lg:px-20 lg:py-7">
        {items.map((i) => (
          <div
            key={i.v}
            className={`items-center gap-2 lg:flex lg:gap-3 ${i.hideMobile ? "hidden" : "flex"}`}
          >
            <dt className="sr-only">{i.d}</dt>
            <dd className="text-[17px] font-bold tracking-[-0.255px] whitespace-nowrap text-[#1C1C1E] lg:text-[22px] lg:tracking-[-0.33px]">
              {i.v}
            </dd>
            <dd className="text-[11px] font-medium text-[#6E6E73] lg:w-[130px] lg:text-[13px] lg:leading-[1.3]">
              <span className="lg:hidden">{i.m}</span>
              <span className="hidden lg:inline">{i.d}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function HowItWorks() {
  const steps = [
    {
      icon: <MapPin />,
      title: "Tell us where you’re flying",
      m: "Pick your passport and destination. We show the exact visa, fee and delivery date.",
      d: "Pick your passport and destination. We show the exact visa you need, the fee, and the date you’ll have it by.",
    },
    {
      icon: <Upload />,
      title: "Upload once — we do the paperwork",
      m: "Snap your passport and a photo. Atlys fills the forms and checks every document.",
      d: "Snap your passport and a photo. Atlys fills the government forms, checks every document and books appointments if needed.",
    },
    {
      icon: <Radar />,
      title: "Track live, receive on time",
      m: "Follow each step in the app. Late visa? Full refund — our fee comes back to you.",
      d: "Follow each step in the app. If your visa is ever late, you get your money back. Our fee comes back to you.",
    },
  ];
  return (
    <section id="how-it-works" className="scroll-mt-16 bg-[#F7F7F9] py-12 lg:py-[88px]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-5 px-5 lg:gap-10 lg:px-20">
        <div className="flex flex-col gap-2 lg:gap-2.5">
          <h2 className={`${H2} text-[#1C1C1E]`}>Your visa in three steps</h2>
          <p className="text-sm leading-[1.5] text-[#6E6E73] lg:text-base">
            No embassy queues, no confusing forms. Atlys does the work — you just travel.
          </p>
        </div>
        <ol className="flex flex-col gap-5 lg:flex-row">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="flex gap-4 rounded-2xl border border-[#EEEEF2] bg-white p-[18px] lg:flex-1 lg:flex-col lg:gap-5 lg:rounded-brand lg:p-7"
            >
              <div className="flex shrink-0 items-start justify-between lg:w-full lg:items-center">
                <span className="flex size-10 items-center justify-center rounded-xl bg-[#EEF0FF] text-primary lg:size-11 lg:rounded-[13.2px]">
                  {s.icon}
                </span>
                <span className="hidden text-[13px] font-bold tracking-[1.04px] text-[#C7C7CC] lg:block">
                  0{i + 1}
                </span>
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-1.5 lg:gap-5">
                <h3 className="text-base leading-[1.25] font-semibold tracking-[-0.08px] text-[#1C1C1E] lg:text-xl lg:tracking-[-0.2px]">
                  {s.title}
                </h3>
                <p className="text-[13px] leading-[1.5] text-[#6E6E73] lg:text-[15px] lg:leading-[1.55]">
                  <span className="lg:hidden">{s.m}</span>
                  <span className="hidden lg:inline">{s.d}</span>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Perks() {
  const perks: { icon: ReactNode; bg: string; color: string; m: string; d: string; p: string }[] = [
    {
      icon: <Clock />,
      bg: "#EEF0FF",
      color: "#5057EA",
      m: "On-time or money back",
      d: "On-time, or your money back",
      p: "Every visa shows its delivery date before you pay. Miss it and our fee comes back.",
    },
    {
      icon: <Refresh />,
      bg: "#E8F8F0",
      color: "#0C9769",
      m: "Free re-application",
      d: "Denied before? We’ve got you",
      p: "98.9% approval. If a visa is denied we build a free re-application strategy; denied again and you get every dollar back.",
    },
    {
      icon: <Radar />,
      bg: "#FFF4E5",
      color: "#F59E0B",
      m: "Live tracking, 24×7",
      d: "Live tracking, 24 × 7 humans",
      p: "Watch your application move in real time and talk to a real visa expert on chat or call, any hour, any day.",
    },
    {
      icon: <Tag />,
      bg: "#FDE8F3",
      color: "#EC4899",
      m: "Lowest price, audited",
      d: "Lowest price, audited",
      p: "We publish a monthly fee-change audit. If you find the same visa cheaper elsewhere, we match it.",
    },
  ];
  return (
    <section id="perks" className="bg-white py-12 lg:py-[88px]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-5 px-5 lg:gap-10 lg:px-20">
        <div className="flex items-end justify-between gap-6">
          <div className="flex flex-col gap-2 lg:gap-2.5">
            <h2 className={`${H2} text-[#1C1C1E]`}>Your visa comes with more</h2>
            <p className="text-sm leading-[1.5] text-[#6E6E73] lg:text-base">
              <span className="lg:hidden">
                Always On-time, live tracking and human support — at the lowest price.
              </span>
              <span className="hidden lg:inline">
                Every Atlys application includes an on-time refund policy, live tracking and human support — at the lowest price, audited monthly.
              </span>
            </p>
          </div>
          <a
            href="#express-faq"
            className="hidden shrink-0 items-center gap-2 pb-1 text-sm font-semibold whitespace-nowrap text-primary lg:flex"
          >
            What happens if we&apos;re late
            <ArrowRight />
          </a>
        </div>
        <ul className="grid grid-cols-2 gap-3 lg:flex lg:gap-5">
          {perks.map((p) => (
            <li
              key={p.m}
              className="flex flex-col gap-3 rounded-2xl bg-[#F7F7F9] p-4 lg:flex-1 lg:gap-4 lg:rounded-brand lg:p-6"
            >
              <span
                className="flex size-9 items-center justify-center rounded-[10.8px] lg:size-11 lg:rounded-[13.2px]"
                style={{ backgroundColor: p.bg, color: p.color }}
              >
                {p.icon}
              </span>
              <h3 className="text-sm leading-[1.3] font-semibold tracking-[-0.07px] text-[#1C1C1E] lg:text-[17px] lg:tracking-[-0.085px]">
                <span className="lg:hidden">{p.m}</span>
                <span className="hidden lg:inline">{p.d}</span>
              </h3>
              <p className="hidden text-sm leading-[1.55] text-[#6E6E73] lg:block">{p.p}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const REVIEWS = [
  {
    text: "This process was a huge improvement over trying to complete the India visa application online. The official form asks an overwhelming number of questions and can honestly feel like a deterrent to even visiting.\n\nWith this service, it was simple and straightforward. I only needed to enter my departure date, my full name, and upload a photo of myself along with my passport. That was it. Three quick steps.\n\nThe experience was smooth, efficient, and stress-free. If you’re trying to avoid the complexity of the standard application process, this is a much better option.",
    name: "Louis B.",
    city: "Montgomery",
    visa: "India E-Visa",
    to: "IN",
  },
  {
    text: "This was a fast and easy process and the visa actually came earlier than expected.",
    name: "customer",
    city: "",
    visa: "Vietnam E-Visa",
    to: "VN",
  },
  {
    text: "Issued my Morocco visa within the time they promised. You can see all the updates and timeline in the app. Paid their fee only after I got my visa!",
    name: "Agaheiormshaygabwjddne",
    city: "",
    visa: "Morocco",
    to: "MA",
  },
];

export function WallOfLove() {
  return (
    <section id="wall-of-love" className="bg-[#0C1020] py-12 lg:py-24">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-5 px-5 lg:gap-10 lg:px-20">
        <div className="flex items-end justify-between gap-6">
          <div className="flex flex-col gap-2 lg:gap-2.5">
            <h2 className={`${H2} text-white`}>Wall of Love</h2>
            <p className="text-sm leading-[1.5] text-white/70 lg:text-base">
              <span className="lg:hidden">20K+ travelers rate Atlys 4.6 / 5 on Trustpilot.</span>
              <span className="hidden lg:inline">
                20K+ travelers rate Atlys 4.6 / 5 on Trustpilot. Here’s what American travelers said this month.
              </span>
            </p>
          </div>
          <a
            href="https://www.trustpilot.com/review/atlys.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 items-center gap-2 pb-1 text-sm font-semibold whitespace-nowrap text-white lg:flex"
          >
            Read all 20K+ reviews
            <ArrowRight />
          </a>
        </div>
        <ul className="flex flex-col gap-5 lg:flex-row lg:items-stretch">
          {REVIEWS.map((r) => (
            <li
              key={r.name + r.to}
              className="rounded-2xl border border-white/10 bg-white/[0.06] lg:flex-1 lg:rounded-brand"
            >
              <div className="flex h-full flex-col gap-3.5 p-5 lg:gap-5 lg:p-7">
                <span className="flex items-center gap-0.5 lg:gap-[3px]" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <TrustStar key={i} className="size-4 lg:size-5" />
                  ))}
                </span>
                <blockquote className="text-[15px] leading-[1.5] whitespace-pre-line text-white lg:text-[17px]">
                  “{r.text}”
                </blockquote>
                <div className="mt-auto flex items-center justify-between gap-3">
                  <div className="flex min-w-0 flex-col gap-[3px] text-white">
                    <span className="truncate text-[13px] font-semibold lg:text-sm">
                      {r.name}
                      {r.city && <span className="lg:hidden"> · {r.city}</span>}
                    </span>
                    <span className="hidden text-xs font-medium text-white/60 lg:block lg:whitespace-pre">
                      {r.city ? `${r.city}  ·  ` : ""}
                      {r.visa}
                    </span>
                  </div>
                  <span className="flex shrink-0 items-center gap-1.5">
                    <Flag code="US" className="size-5 lg:size-[22px]" />
                    <ArrowRight width={12} height={12} className="text-white/50" />
                    <Flag code={r.to} className="size-5 lg:size-[22px]" />
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const FAQS = [
  {
    q: "Do I need a visa for my destination?",
    m: "Choose your passport and destination above — we’ll instantly show whether you need a visa, an eTA, or nothing at all.",
    d: "Choose your passport and destination above — we’ll instantly show whether you need a visa, an eTA, or nothing at all, plus the fee and processing time.",
  },
  {
    q: "What happens if my visa is late?",
    m: "Every visa shows a delivery date before you pay. If your visa arrives after that date, Atlys refunds you in full — government fee and service fee.",
  },
  {
    q: "How long does it take to get my visa?",
    m: "It depends on the destination — from minutes for an arrival card to a few days for most e-visas. The exact date is shown on each visa before you start.",
  },
  {
    q: "What happens if my visa is denied?",
    m: "We build a free re-application strategy with you. If it is denied again, you get every dollar back.",
  },
  {
    q: "Can I apply for my whole family in one go?",
    m: "Yes. Add every traveler to a single application — one upload, one payment, and one delivery date for the whole group.",
  },
  {
    q: "Which documents do I need?",
    m: "For most e-visas, just your passport and a photo. Anything extra is listed on the visa page before you pay, and Atlys checks every document before it is submitted.",
  },
];

export function Faq({ expertCta }: { expertCta: ReactNode }) {
  return (
    <section id="express-faq" className="scroll-mt-16 bg-white py-12 lg:py-24">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-2 px-5 lg:flex-row lg:items-start lg:gap-20 lg:px-20">
        <div className="flex flex-col gap-4 lg:w-[420px] lg:shrink-0">
          <h2 className={`${H2} text-[#1C1C1E] lg:whitespace-nowrap`}>Questions, answered</h2>
          <p className="hidden text-base leading-[1.5] text-[#6E6E73] lg:block lg:w-[380px]">
            Still unsure? Talk to a visa expert on live video call — free, any time.
          </p>
          <div className="hidden lg:block">{expertCta}</div>
        </div>
        <div className="flex flex-1 flex-col">
          {FAQS.map((f, i) => (
            <details key={f.q} open={i === 0} className="group border-b border-[#E5E5EA] py-4 lg:py-[22px]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <span className="text-[15px] leading-[1.3] font-semibold tracking-[-0.075px] text-[#1C1C1E] lg:text-[17px] lg:tracking-[-0.085px]">
                  {f.q}
                </span>
                <ChevronDown className="faq-chevron shrink-0 text-[#8E8E93] transition-transform" />
              </summary>
              <p className="pt-2.5 text-[13px] leading-[1.5] text-[#6E6E73] lg:pt-3 lg:text-[15px] lg:leading-[1.55]">
                <span className={f.d ? "lg:hidden" : ""}>{f.m}</span>
                {f.d && <span className="hidden lg:inline">{f.d}</span>}
              </p>
            </details>
          ))}
          <div className="pt-5 lg:hidden">{expertCta}</div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const cols: { h: string; links: [string, string, boolean?][] }[] = [
    {
      h: "Popular visas",
      links: [
        ["Vietnam e-visa", "#popular-routes"],
        ["India e-visa", "#popular-routes"],
        ["Indonesia e-VoA", "#popular-routes"],
        ["Egypt e-visa", "#popular-routes"],
        ["Turkey e-visa", "#popular-routes", true],
        ["USA ESTA", "#popular-routes"],
        ["Sri Lanka ETA", "#popular-routes"],
      ],
    },
    {
      h: "Tools",
      links: [
        ["Requirements Checker", "#hero-route-selector"],
        ["Visa Photo Creator", "#how-it-works"],
        ["Passport Index", "#popular-routes"],
        ["Rejection Recovery", "#express-faq"],
      ],
    },
    {
      h: "Company",
      links: [
        ["Careers", "#"],
        ["Newsroom", "#"],
        ["Contact", "mailto:support@atlys.com"],
        ["Partners", "#"],
        ["Security", "#", true],
      ],
    },
    {
      h: "Trust",
      links: [
        ["Refunds Policy", "#express-faq"],
        ["Fee Change Audit", "#perks"],
        ["Status", "/api/health"],
        ["Wall of Love", "#wall-of-love", true],
      ],
    },
  ];
  const store =
    "flex shrink-0 items-center gap-2 rounded-[10px] border border-white/25 px-3.5 py-2.5";
  return (
    <footer id="express-footer" className="bg-[#111318] text-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 pt-10 pb-7 lg:gap-12 lg:px-20 lg:pt-[72px] lg:pb-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-col gap-5 lg:w-[300px] lg:shrink-0">
            <a href="/" aria-label="Atlys home">
              <Logo gradientId="express-logo-swoosh-footer" className="h-7 w-[60px] text-white lg:h-[31px] lg:w-[66px]" />
            </a>
            <p className="hidden text-sm leading-[1.55] text-white/65 lg:block">
              Visas on time always. Atlys is the fastest way for travelers from 100+ countries to get a visa for 120+ destinations.
            </p>
            <div className="hidden gap-2.5 whitespace-nowrap lg:flex">
              <a href="https://apps.apple.com/app/atlys-visas-on-time/id1514036839" rel="noopener" className={store}>
                <span className="text-[10px] font-medium text-white/60">Get it on</span>
                <span className="text-[13px] font-semibold">App Store</span>
              </a>
              <a href="https://play.google.com/store/apps/details?id=com.atlys.android" rel="noopener" className={store}>
                <span className="text-[10px] font-medium text-white/60">Get it on</span>
                <span className="text-[13px] font-semibold">Google Play</span>
              </a>
            </div>
          </div>
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-4 gap-y-6 lg:flex lg:grow lg:justify-between lg:gap-6 lg:pl-20"
          >
            {cols.map((c) => (
              <div key={c.h} className="flex flex-col gap-2.5 lg:gap-3">
                <h3 className="text-[11px] font-bold tracking-[0.88px] text-white/50 lg:text-xs lg:tracking-[0.96px]">
                  {c.h}
                </h3>
                {c.links.map(([l, h, hide]) => (
                  <a
                    key={l}
                    href={h}
                    className={`text-[13px] text-white/85 hover:text-white lg:text-sm ${hide ? "hidden lg:block" : ""}`}
                  >
                    {l}
                  </a>
                ))}
              </div>
            ))}
          </nav>
        </div>
        <div className="flex flex-col text-[11px] leading-[1.6] font-medium text-white/50 lg:flex-row lg:items-center lg:justify-between lg:border-t lg:border-white/[0.12] lg:pt-6 lg:text-xs lg:leading-normal">
          <p className="lg:whitespace-pre">
            <span>© 2026 Atlys Inc.</span>
            <span>{"  ·  "}<a href="#" className="hover:text-white">Privacy</a></span>
            <span>{"  ·  "}<a href="#" className="hover:text-white">Terms</a></span>
            <span className="hidden lg:inline">
              {"  ·  "}
              <a href="#" className="hover:text-white">Do Not Sell or Share My Personal Information</a>
            </span>
          </p>
          <p className="lg:whitespace-pre">Sydney{"  ·  "}London{"  ·  "}New York{"  ·  "}Dubai</p>
        </div>
      </div>
    </footer>
  );
}

export { Video };
