/**
 * Single source of truth for business details.
 *
 * Values set to `null` (or empty lists) have not been confirmed by the
 * business owner yet. Components must hide anything that depends on a
 * missing value instead of showing placeholder text.
 */

export type SocialLink = {
  label: string;
  href: string;
};

export const business = {
  name: "The Timely Toolbox LLC",
  shortName: "The Timely Toolbox",
  owner: "Joshua Corona",
  tagline: "Fixing It Right, On Time, Every Time.",
  /** One-line description of how the business operates (mobile, not a shop). */
  serviceType: "Mobile automotive repair and diagnostics",
  domain: "https://www.thetimelytoolbox.com", // confirm www vs. non-www before launch
  city: "Maricopa",
  state: "Arizona",
  stateCode: "AZ",

  phone: "(907) 385-9286" as string | null, // calls and texts
  smsPhone: null as string | null, // only if texts go to a different number
  email: null as string | null, // not shown publicly; form requests go by email separately
  hours: "Tue–Sat: 7 AM–5 PM · Sun–Mon: Closed" as string | null,
  /** Machine-readable hours for structured data. */
  openingHours: { days: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "07:00", closes: "17:00" },
  social: [] as SocialLink[],

  // Primary areas confirmed by the owner. Travel throughout Arizona is also available.
  serviceAreas: ["Maricopa, AZ", "Casa Grande, AZ", "Chandler, AZ"],
  serviceAreaNote: "and surrounding communities, with travel throughout Arizona",

  // Confirmed by the owner and the photos he supplied (award plaques,
  // Ford/Lincoln training certificates, ASE certificate).
  trustPoints: [
    {
      icon: "medal",
      title: "ASE Certified",
      text: "ASE credentials and 25+ technical certifications."
    },
    {
      icon: "building",
      title: "Ford & Lincoln Trained",
      text: "Dealer technical training, from engine fundamentals to high-voltage systems."
    },
    {
      icon: "pulse",
      title: "Advanced Diagnostics",
      text: "Finding the real cause before replacing parts."
    },
    {
      icon: "heart",
      title: "Honest & Dependable",
      text: "Clear estimates, no surprise work, and an A+ rating with the BBB."
    }
  ],

  // Crème de la Copa, Kramer Media (Maricopa community vote).
  awards: {
    title: "Voted Top 3 Best Automotive Repair",
    years: "2025 & 2026",
    source: "Crème de la Copa, voted by the Maricopa community"
  },

  pricing: {
    laborRatePerHour: 125,
    diagnosticsFrom: 125,
    travelFeePerMile: 1
  }
} as const;

/** E.164 phone number (+1 for 10-digit US numbers). */
export function toE164(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.length === 10 ? `+1${digits}` : `+${digits}`;
}

/** `tel:` link, or null when no phone number has been confirmed. */
export function getCallHref() {
  return business.phone ? `tel:${toE164(business.phone)}` : null;
}

/** `sms:` link, or null when no texting number has been confirmed. */
export function getTextHref() {
  const number = business.smsPhone ?? business.phone;
  return number ? `sms:${toE164(number)}` : null;
}
