import { business } from "@/data/business";
import type { Faq } from "@/data/faqs";
import type { ServiceGuide } from "@/data/serviceGuides";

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
  /** Optional symptom table and short sections written for this city. */
  guide?: ServiceGuide;
  /** Article slugs that help drivers in this city. */
  articles: string[];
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
    metaDescription: `ASE certified mobile mechanic for Casa Grande, AZ. No-starts, diagnostics from $${diagnosticsFrom}, brakes and work truck repair at your home, job site or business.`,
    intro:
      "Car or work truck down in Casa Grande? We bring diagnostics and repair to your home, job site or business, so you can skip the tow and the waiting room.",
    image: "/images/owner-at-work.webp",
    imageAlt: "Joshua Corona, owner of The Timely Toolbox, at work on a vehicle",
    aboutTitle: "Repairs Where Your Vehicle Is",
    about: [
      "The Timely Toolbox is based in Maricopa, and Casa Grande is one of our primary service areas. Owner Joshua Corona is ASE certified and Ford and Lincoln trained, and you talk directly with the person working on your vehicle.",
      "We work on everyday cars and trucks as well as business vehicles. Tractor and motorcycle repairs are also available, depending on the schedule.",
      "You get an estimate before any repair begins. If your vehicle needs something we can't do where it's parked, we'll tell you."
    ],
    helpTitle: "Good Reasons to Call",
    help: [
      "A vehicle that won't start or isn't safe to drive",
      "Work trucks that need service without leaving the job",
      "Warning lights that need a real diagnosis",
      "A check before a long drive to Phoenix or Tucson",
      "A tractor that needs repair, when the schedule allows"
    ],
    services: [
      "automotive-diagnostics",
      "electrical-repair",
      "engine-repair",
      "brake-services",
      "general-automotive-repair",
      "suspension-steering"
    ],
    guide: {
      tableTitle: "Is It Safe to Drive?",
      rows: [
        {
          symptom: "Won't start at home or on the job",
          cause: "Battery, starter, alternator, wiring or fuel supply",
          action: "Leave it parked. We can test it there"
        },
        {
          symptom: "Running hot on the highway",
          cause: "Low coolant, a leak, a worn water pump or a fan fault",
          action: "Pull over safely and turn the engine off"
        },
        {
          symptom: "Battery light comes on while driving",
          cause: "The alternator, its belt or the charging wiring",
          action: "Head somewhere safe; it may stall"
        },
        {
          symptom: "Weak acceleration after dusty driving",
          cause: "A clogged air filter, or a sensor or fuel problem",
          action: "Check the filter, then book a diagnosis"
        },
        {
          symptom: "Truck pulls or shakes when braking",
          cause: "Worn pads, a sticking caliper or damaged rotors",
          action: "Stop towing and have it checked soon"
        }
      ],
      sections: [
        {
          title: "Broken Down on I-10 or I-8?",
          text: "A highway shoulder isn't a safe place for a repair. If you're in danger, call 911. Otherwise, have the vehicle towed to your home, work or another safe place, then send us the location. We work by appointment, not as an emergency roadside service."
        },
        {
          title: "Dust, Heat and Long Drives",
          text: "Dusty roads can clog air and cabin filters sooner, and heat is hard on batteries, coolant and tires. If you drive to Phoenix or Tucson often, have the fluids, belts, hoses, battery and brakes checked before summer."
        },
        {
          title: "Work Trucks and Farm Vehicles",
          text: "Tell us how many vehicles you have, where they're parked and what each one needs. We can look at more than one in a visit when time allows. Tractor work depends on the schedule, so send the make, model and problem first."
        }
      ]
    },
    articles: ["fleet-maintenance-schedule-work-trucks", "car-wont-start-clicking", "mobile-mechanic-cost-arizona"],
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
        question: "My car won't start in Casa Grande. Do I need a tow?",
        answer:
          "Often not. If it's parked somewhere safe with room to work, we can test the battery, starter and alternator there. Tell us if it clicks, cranks or stays silent when you turn the key."
      },
      {
        question: "Do cars in Casa Grande need an emissions test?",
        answer:
          "Casa Grande isn't in the Phoenix testing area listed in state law. But the state says people who regularly commute into the Phoenix or Tucson areas for work or school need the test too. Your registration renewal notice tells you if one is due."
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
    metaDescription: `ASE certified mobile mechanic for Chandler, AZ. Diagnostics from $${diagnosticsFrom}, brakes, no-starts and check-engine lights at your home or work. Open Tuesday to Saturday.`,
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
      "When the check-engine light is on and your emissions test is due",
      "When brakes start to squeal or grind",
      "When routine maintenance is due",
      "When you want a clear answer before paying for parts"
    ],
    services: [
      "automotive-diagnostics",
      "brake-services",
      "electrical-repair",
      "general-automotive-repair",
      "engine-repair",
      "suspension-steering"
    ],
    guide: {
      tableTitle: "What's Your Car Doing?",
      rows: [
        {
          symptom: "Check-engine light is on",
          cause: "An engine, sensor or emissions fault. Cars from 1996 and newer can't pass an Arizona emissions test with it on",
          action: "Book a diagnosis before your test"
        },
        {
          symptom: "It won't start in the driveway or the office lot",
          cause: "Battery, starter, alternator, wiring or fuel supply",
          action: "Tell us if it clicks, cranks or stays silent"
        },
        {
          symptom: "Brakes squeal or grind",
          cause: "Worn pads, and sometimes damaged rotors",
          action: "Grinding: stop driving and call"
        },
        {
          symptom: "Temperature gauge climbs in traffic",
          cause: "Low coolant, a leak, a fan fault or a bad thermostat",
          action: "Pull over and turn the engine off"
        },
        {
          symptom: "Clunks over speed bumps",
          cause: "Worn suspension or steering parts",
          action: "Have it checked soon"
        }
      ],
      sections: [
        {
          title: "Before an Emissions Test",
          text: "Chandler is in the greater Phoenix area, where most vehicles more than five years old need a state emissions test. If the check-engine light is on, we can find the cause at your home or work and give you an estimate for the repair. We don't run the state test itself."
        },
        {
          title: "At Work, at Home, in a Lot",
          text: "A flat, paved spot with room to open the doors and hood is best. In an apartment complex, HOA or office lot, ask the manager if repairs are allowed before you book. If the spot won't work, tell us and we'll talk through the options."
        },
        {
          title: "What Needs a Shop",
          text: "Most diagnostics, brake, battery, starter and maintenance work can be done where you park. Wheel alignments, tire mounting and jobs that need a lift can't. If your car needs one of those, we'll tell you before you spend money with us."
        }
      ]
    },
    articles: ["arizona-emissions-test-check-engine-light", "what-can-a-mobile-mechanic-fix", "mobile-mechanic-cost-arizona"],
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
        question: "Can my car pass emissions in Chandler with the check-engine light on?",
        answer:
          "Not if it's a 1996 or newer vehicle. Arizona's emissions program says those vehicles can't pass with the light on. We can diagnose the cause at your home or work before you go for the test."
      },
      {
        question: "Is there a travel fee for Chandler?",
        answer: `Chandler is one of our primary service areas. The $${travelFeePerMile} per mile travel fee applies outside our primary areas. Send your location and we'll confirm.`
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
