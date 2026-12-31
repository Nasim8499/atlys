// Static source data (also used to seed the DB and as a resilient fallback).

export type VisaType = "E-VISA" | "STICKER" | "TDAC" | "ETA";
export type DocsKind = "only_passport" | "passport_plus";

export type DestinationRow = {
  code: string;
  slug: string;
  name: string;
  visaType: VisaType;
  validity: string;
  fee: number;
  etaHours: number;
  docs: DocsKind;
  position: number;
};

// code, slug, name, type, validity, fee, etaHours, docs
type Tuple = [string, string, string, VisaType, string, number, number, DocsKind];

const T: Tuple[] = [
  ["VN", "vietnam-visa", "Vietnam", "E-VISA", "90 DAYS", 79, 150, "only_passport"],
  ["IN", "india-visa", "India", "E-VISA", "30 DAYS", 74, 72, "only_passport"],
  ["CN", "china-visa", "China", "STICKER", "10 YEARS", 489, 288, "passport_plus"],
  ["EG", "egypt-visa", "Egypt", "E-VISA", "90 DAYS", 88, 96, "only_passport"],
  ["BR", "brazil-visa", "Brazil", "E-VISA", "10 YEARS", 135, 120, "passport_plus"],
  ["KE", "kenya-visa", "Kenya", "E-VISA", "90 DAYS", 136, 72, "only_passport"],
  ["TZ", "tanzania-visa", "Tanzania", "E-VISA", "1 YEAR", 167, 96, "only_passport"],
  ["KH", "cambodia-visa", "Cambodia", "E-VISA", "90 DAYS", 50, 48, "only_passport"],
  ["ID", "indonesia-visa", "Indonesia", "E-VISA", "90 DAYS", 80, 24, "only_passport"],
  ["TH", "thailand-visa", "Thailand", "TDAC", "90 DAYS", 61, 6, "only_passport"],
  ["SA", "saudi-visa", "Saudi Arabia", "E-VISA", "365 DAYS", 147, 48, "passport_plus"],
  ["LK", "sri-lanka-visa", "Sri Lanka", "E-VISA", "120 DAYS", 45, 48, "only_passport"],
  ["VE", "venezuela-visa", "Venezuela", "E-VISA", "90 DAYS", 223, 480, "passport_plus"],
  ["PK", "pakistan-visa", "Pakistan", "E-VISA", "60 DAYS", 165, 168, "passport_plus"],
  ["AE", "dubai-visa", "United Arab Emirates", "E-VISA", "60 DAYS", 100, 48, "only_passport"],
  ["AU", "australia-visa", "Australia", "E-VISA", "6 MONTHS", 278, 120, "passport_plus"],
  ["GB", "uk-visa", "United Kingdom", "E-VISA", "2 YEARS", 72, 24, "only_passport"],
  ["JP", "japan-visa", "Japan", "E-VISA", "90 DAYS", 86, 120, "passport_plus"],
  ["MY", "malaysia-visa", "Malaysia", "E-VISA", "30 DAYS", 16, 24, "only_passport"],
  ["KR", "south-korea-visa", "South Korea", "ETA", "3 YEARS", 13, 24, "only_passport"],
  ["AZ", "azerbaijan-visa", "Azerbaijan", "E-VISA", "90 DAYS", 60, 72, "only_passport"],
  ["BH", "bahrain-visa", "Bahrain", "E-VISA", "90 DAYS", 67, 72, "only_passport"],
  ["KW", "kuwait-visa", "Kuwait", "E-VISA", "30 DAYS", 30, 96, "only_passport"],
  ["SG", "singapore-visa", "Singapore", "E-VISA", "2 YEARS", 100, 72, "only_passport"],
  ["NP", "nepal-visa", "Nepal", "E-VISA", "90 DAYS", 180, 72, "only_passport"],
  ["ET", "ethiopia-visa", "Ethiopia", "E-VISA", "90 DAYS", 98, 96, "only_passport"],
  ["IL", "israel-visa", "Israel", "E-VISA", "2 YEARS", 40, 12, "only_passport"],
  ["LA", "laos-visa", "Laos", "E-VISA", "60 DAYS", 70, 96, "only_passport"],
  ["BD", "bangladesh-visa", "Bangladesh", "E-VISA", "90 DAYS", 60, 120, "passport_plus"],
  ["QA", "qatar-visa", "Qatar", "E-VISA", "15 DAYS", 75, 72, "only_passport"],
  ["CD", "congo-visa", "Congo - Kinshasa", "E-VISA", "30 DAYS", 350, 168, "passport_plus"],
  ["DJ", "djibouti-visa", "Djibouti", "E-VISA", "90 DAYS", 84, 96, "only_passport"],
  ["PG", "papua-new-guinea-visa", "Papua New Guinea", "E-VISA", "180 DAYS", 83, 120, "only_passport"],
  ["SL", "sierra-leone-visa", "Sierra Leone", "E-VISA", "60 DAYS", 109, 120, "only_passport"],
  ["MG", "madagascar-visa", "Madagascar", "E-VISA", "60 DAYS", 75, 96, "only_passport"],
  ["GA", "gabon-visa", "Gabon", "E-VISA", "90 DAYS", 138, 120, "only_passport"],
  ["GH", "ghana-visa", "Ghana", "E-VISA", "90 DAYS", 319, 240, "passport_plus"],
  ["GN", "guinea-visa", "Guinea", "E-VISA", "90 DAYS", 19, 120, "only_passport"],
  ["SS", "south-sudan-visa", "South Sudan", "E-VISA", "60 DAYS", 136, 168, "passport_plus"],
  ["UG", "uganda-visa", "Uganda", "E-VISA", "90 DAYS", 84, 96, "only_passport"],
  ["RW", "rwanda-visa", "Rwanda", "E-VISA", "30 DAYS", 60, 72, "only_passport"],
  ["CM", "cameroon-visa", "Cameroon", "E-VISA", "15 DAYS", 193, 168, "passport_plus"],
  ["NG", "nigeria-visa", "Nigeria", "E-VISA", "90 DAYS", 185, 192, "passport_plus"],
  ["IQ", "iraq-visa", "Iraq", "E-VISA", "90 DAYS", 60, 120, "only_passport"],
  ["BT", "bhutan-visa", "Bhutan", "E-VISA", "90 DAYS", 48, 96, "only_passport"],
  ["CG", "congo-visa", "Congo - Brazzaville", "E-VISA", "90 DAYS", 100, 144, "only_passport"],
  ["ZW", "zimbabwe-visa", "Zimbabwe", "E-VISA", "90 DAYS", 90, 96, "only_passport"],
  ["BF", "burkina-faso-visa", "Burkina Faso", "E-VISA", "90 DAYS", 500, 168, "passport_plus"],
  ["BJ", "benin-visa", "Benin", "E-VISA", "30 DAYS", 120, 96, "only_passport"],
  ["KN", "saint-kitts-and-nevis-visa", "St. Kitts & Nevis", "E-VISA", "90 DAYS", 27, 72, "only_passport"],
  ["MM", "myanmar-visa", "Myanmar (Burma)", "E-VISA", "90 DAYS", 96, 120, "only_passport"],
  ["NA", "namibia-visa", "Namibia", "E-VISA", "90 DAYS", 200, 168, "passport_plus"],
  ["AW", "aruba-visa", "Aruba", "E-VISA", "30 DAYS", 50, 48, "only_passport"],
  ["TL", "timor-leste-visa", "Timor-Leste", "E-VISA", "90 DAYS", 36, 72, "only_passport"],
  ["CI", "cote-divoire-visa", "Côte d’Ivoire", "E-VISA", "90 DAYS", 150, 120, "only_passport"],
  ["BI", "burundi-visa", "Burundi", "E-VISA", "30 DAYS", 23, 72, "only_passport"],
  ["ST", "sao-tome-and-principe-visa", "São Tomé & Príncipe", "E-VISA", "90 DAYS", 6, 72, "only_passport"],
  ["TR", "turkey-visa", "Türkiye", "E-VISA", "180 DAYS", 62, 12, "only_passport"],
  ["MA", "morocco-visa", "Morocco", "E-VISA", "90 DAYS", 55, 48, "only_passport"],
];

export const DESTINATIONS: DestinationRow[] = T.map((t, i) => ({
  code: t[0],
  slug: t[1],
  name: t[2],
  visaType: t[3],
  validity: t[4],
  fee: t[5],
  etaHours: t[6],
  docs: t[7],
  position: i,
}));

export const PASSPORTS: { code: string; name: string }[] = [
  ["US", "United States"],
  ["GB", "United Kingdom"],
  ["CA", "Canada"],
  ["AU", "Australia"],
  ["NZ", "New Zealand"],
  ["IN", "India"],
  ["DE", "Germany"],
  ["FR", "France"],
  ["ES", "Spain"],
  ["IT", "Italy"],
  ["NL", "Netherlands"],
  ["IE", "Ireland"],
  ["SE", "Sweden"],
  ["CH", "Switzerland"],
  ["SG", "Singapore"],
  ["AE", "United Arab Emirates"],
  ["JP", "Japan"],
  ["KR", "South Korea"],
  ["MX", "Mexico"],
  ["BR", "Brazil"],
  ["ZA", "South Africa"],
  ["PH", "Philippines"],
  ["PK", "Pakistan"],
  ["NG", "Nigeria"],
  ["EG", "Egypt"],
  ["SA", "Saudi Arabia"],
].map(([code, name]) => ({ code, name }));

export const TYPE_FILTERS = [
  { value: "all", label: "All visa types" },
  { value: "E-VISA", label: "E-visa" },
  { value: "ETA", label: "ETA" },
  { value: "TDAC", label: "Arrival card (TDAC)" },
  { value: "STICKER", label: "Sticker visa" },
];

export const DELIVERY_FILTERS = [
  { value: "any", label: "Any time", max: Infinity },
  { value: "48h", label: "Within 48 hours", max: 48 },
  { value: "week", label: "Within a week", max: 168 },
  { value: "month", label: "Within a month", max: 720 },
];

export const DOC_FILTERS = [
  { value: "any", label: "Any documents" },
  { value: "only_passport", label: "Only passport" },
  { value: "passport_plus", label: "Passport + more" },
];

export const TRAVEL_FILTERS = [
  { value: "any", label: "Select dates", days: Infinity },
  { value: "7", label: "Next 7 days", days: 7 },
  { value: "14", label: "In 2 weeks", days: 14 },
  { value: "30", label: "In a month", days: 30 },
  { value: "90", label: "In 3 months", days: 90 },
];

export const flagUrl = (code: string) =>
  `https://media.atlys.com/image/upload/country_flags/${code.toLowerCase()}.svg`;

export const NY_TZ = "America/New_York";

export function formatEta(date: Date, short: boolean): string {
  if (short) {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      timeZone: NY_TZ,
    }).format(date);
  }
  const d = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    timeZone: NY_TZ,
  }).format(date);
  const t = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: NY_TZ,
  }).format(date);
  return `${d}, ${t}`;
}

export type Destination = DestinationRow & {
  etaIso: string;
  etaShort: string;
  etaLong: string;
};

export function decorate(rows: DestinationRow[], now = new Date()): Destination[] {
  return rows.map((r) => {
    const eta = new Date(now.getTime() + r.etaHours * 3600 * 1000);
    return {
      ...r,
      etaIso: eta.toISOString(),
      etaShort: formatEta(eta, true),
      etaLong: formatEta(eta, false),
    };
  });
}
