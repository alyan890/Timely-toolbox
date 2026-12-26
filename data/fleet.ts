import { business } from "@/data/business";
import type { Faq } from "@/data/faqs";

const { diagnosticsFrom, laborRatePerHour, travelFeePerMile } = business.pricing;

/**
 * Fleet page content. Fleet work is an area the owner wants to grow, so don't
 * imply existing contracts, client counts, response times or discounts.
 */
export const fleetVehicles = ["Work vans", "Pickup trucks", "Company cars", "Service vehicles"];

export const fleetWork: { title: string; text: string; href: string }[] = [
  {
    title: "Preventive Maintenance",
    text: "Oil and filter changes, fluids, belts, hoses and inspections, planned around your workday.",
    href: "/services/general-automotive-repair"
  },
  {
    title: "Diagnostics",
    text: "Warning lights and running problems traced to the real cause before parts are replaced.",
    href: "/services/automotive-diagnostics"
  },
  {
    title: "Brakes",
    text: "Inspections, pads, rotors, calipers and brake lines for vehicles that work hard every day.",
    href: "/services/brake-services"
  },
  {
    title: "Starting & Electrical",
    text: "No-starts, dead batteries, charging faults, wiring and lighting problems.",
    href: "/services/electrical-repair"
  },
  {
    title: "Suspension & Steering",
    text: "Clunks, loose steering and uneven tire wear found and repaired.",
    href: "/services/suspension-steering"
  },
  {
    title: "Engine Repair",
    text: "Leaks, misfires, overheating and loss of power diagnosed and repaired.",
    href: "/services/engine-repair"
  }
];

export const fleetSteps = [
  {
    title: "Tell Us About Your Fleet",
    text: "Share how many vehicles you run, what they are and where they're kept."
  },
  {
    title: "Plan the Work",
    text: "We talk through what each vehicle needs and agree on times that suit your workday."
  },
  {
    title: "Service On-Site",
    text: "We come to your business, yard or job site. You get an estimate before any repair begins."
  },
  {
    title: "Clear Updates",
    text: "You hear what was found, what was done and what to keep an eye on next."
  }
];

export const fleetChecklist = [
  "Year, make, model and mileage of each vehicle",
  "Any warning lights or problems drivers have noticed",
  "Where the vehicles are parked and when they're free",
  "Who we should contact to approve estimates"
];

export const fleetFaqs: Faq[] = [
  {
    question: "Do you service fleet vehicles at our location?",
    answer:
      "Yes. We're a mobile service, so we come to your business, yard or job site. Your team doesn't have to drop vehicles off at a shop and arrange rides back."
  },
  {
    question: "How many vehicles do we need to have?",
    answer:
      "Send a request whether you run one work truck or several vehicles. Tell us what you have and how you use it, and we'll talk through what makes sense."
  },
  {
    question: "What types of vehicles do you work on?",
    answer:
      "Work vans, pickup trucks, company cars and service vehicles. If you have something larger or specialized, send the year, make and model and we'll confirm whether we can service it."
  },
  {
    question: "How much does fleet service cost?",
    answer: `Labor is $${laborRatePerHour} per hour and diagnostics start at $${diagnosticsFrom}. The total depends on the vehicles and the work needed, and you get an estimate before any repair begins.`
  },
  {
    question: "What areas do you cover for fleet work?",
    answer: `Our primary areas are Maricopa, Casa Grande, Chandler and surrounding communities. We also travel throughout Arizona, with a $${travelFeePerMile} per mile travel fee outside our primary areas.`
  },
  {
    question: "Why does preventive maintenance matter for a fleet?",
    answer:
      "Regular service helps catch worn brakes, weak batteries and leaks before they stop a vehicle mid-job. Planned work is also easier to schedule around than a breakdown."
  }
];
