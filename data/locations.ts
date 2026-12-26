import { business } from "@/data/business";
import type { Faq } from "@/data/faqs";

const { diagnosticsFrom, laborRatePerHour, travelFeePerMile } = business.pricing;

export type Location = {
  slug: string;
  city: string;
  /** Matches the entry in business.serviceAreas. */
  area: string;
  href: string;
  metaDescription: string;
  intro: string;
  image: string;
  imageAlt: string;
  aboutTitle: string;
  about: string[];
  helpTitle: string;
  help: string[];
  /** Service slugs, most relevant first. */
  services: string[];
  faqs: Faq[];
};

/**
 * City pages. Each one needs its own useful content: never copy a page and
 * swap the city name. Maricopa, the home base, is covered by the homepage.
 */
export const locations: Location[] = [
  {
    slug: "casa-grande-az",
    city: "Casa Grande",
    area: "Casa Grande, AZ",
    href: "/service-areas/casa-grande-az",
    metaDescription: `Mobile mechanic serving Casa Grande, AZ. Diagnostics from $${diagnosticsFrom}, engine, electrical and brake repair, and fleet service at your home, job site or business.`,
    intro:
      "Car or work truck down in Casa Grande? We bring diagnostics and repair to your home, job site or business, so you can skip the tow and the waiting room.",
    image: "/images/owner-at-work.webp",
    imageAlt: "Joshua Corona, owner of The Timely Toolbox, at work on a vehicle",
    aboutTitle: "Repairs Where Your Vehicle Is",
    about: [
      "The Timely Toolbox is based in Maricopa, and Casa Grande is one of our primary service areas. Owner Joshua Corona is ASE certified and Ford and Lincoln trained, and you talk directly with him about your vehicle.",
      "We work on everyday cars and trucks as well as business vehicles. Tractor and motorcycle repairs are also available, depending on the schedule."
    ],
    helpTitle: "Good Reasons to Call",
    help: [
      "A vehicle that won't start or isn't safe to drive",
      "Work trucks that need service without leaving the job",
      "Warning lights that need a real diagnosis",
      "A tractor that needs repair, when the schedule allows"
    ],
    services: ["automotive-diagnostics", "electrical-repair", "engine-repair"],
    faqs: [
      {
        question: "Is there a mobile mechanic in Casa Grande, AZ?",
        answer:
          "Yes. The Timely Toolbox is a mobile repair service that comes to homes, job sites and businesses in Casa Grande. We're open Tuesday to Saturday, 7 AM to 5 PM, by appointment."
      },
      {
        question: "Do you charge a travel fee in Casa Grande?",
        answer: `Casa Grande is one of our primary service areas. The $${travelFeePerMile} per mile travel fee applies outside our primary areas. If you're outside the city, send your location and we'll confirm.`
      },
      {
        question: "Can you service work trucks and fleets in Casa Grande?",
        answer:
          "Yes. We handle maintenance, diagnostics and repairs for business and commercial vehicles at your location, so they spend less time off the job."
      },
      {
        question: "Do you repair tractors in Casa Grande?",
        answer:
          "Yes, subject to scheduling availability. Tell us the make and model and what's going on, and we'll let you know if and when we can fit it in."
      }
    ]
  },
  {
    slug: "chandler-az",
    city: "Chandler",
    area: "Chandler, AZ",
    href: "/service-areas/chandler-az",
    metaDescription: `Mobile mechanic serving Chandler, AZ. We come to your home or workplace for diagnostics from $${diagnosticsFrom}, brakes, maintenance and repair. Open Tuesday to Saturday.`,
    intro:
      "Busy week in Chandler? Have your car diagnosed, serviced or repaired in your driveway or at work, without spending the day in a waiting room.",
    image: "/images/real-general-repair.webp",
    imageAlt: "Technician working under the hood of a red Lincoln",
    aboutTitle: "Car Care That Fits Your Day",
    about: [
      "Chandler is one of our primary service areas. You choose the place, home or work, and we confirm a time and bring the tools to you.",
      "You deal with one person from start to finish. Owner Joshua Corona diagnoses the vehicle, explains what's wrong, and gives you an estimate before any repair begins. Joshua's dealer training covers Ford and Lincoln, from engine fundamentals to high-voltage systems."
    ],
    helpTitle: "Popular Times to Book",
    help: [
      "While you're at work or working from home",
      "When brakes start to squeal or grind",
      "When routine maintenance is due",
      "When you want a clear answer before paying for parts"
    ],
    services: ["brake-services", "general-automotive-repair", "automotive-diagnostics"],
    faqs: [
      {
        question: "Can a mechanic come to my home or office in Chandler?",
        answer:
          "Yes. The Timely Toolbox is a mobile service, and we come to homes and workplaces in Chandler. If you're in an apartment or office lot, check that repairs are allowed there before you book."
      },
      {
        question: "How much does a mobile mechanic cost in Chandler?",
        answer: `Diagnostics start at $${diagnosticsFrom} and include a general inspection. Labor is $${laborRatePerHour} per hour. You get an estimate before any repair begins.`
      },
      {
        question: "Do I need to be there during the repair?",
        answer:
          "We need access to the vehicle and the keys, and a way to reach you to approve the estimate. Tell us your schedule when you book and we'll work out the details."
      },
      {
        question: "What days are you available in Chandler?",
        answer:
          "We're open Tuesday to Saturday, 7 AM to 5 PM, and closed Sunday and Monday. Send a request or a text, and we'll confirm a time."
      }
    ]
  }
];

export function getLocation(slug: string) {
  return locations.find((location) => location.slug === slug);
}
