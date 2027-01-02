/**
 * Search titles and descriptions for the service pages. Each page targets one
 * main phrase, so pages don't compete with each other. Maricopa is the home
 * base; Casa Grande and Chandler have their own pages (data/locations.ts).
 */
export const serviceSeo: Record<string, { title: string; h1: string; description: string; serviceType: string }> = {
  "engine-repair": {
    title: "Mobile Engine Repair in Maricopa, AZ",
    h1: "Mobile Engine Repair in Maricopa, AZ",
    description:
      "Misfires, leaks, overheating or loss of power? A mobile mechanic comes to you in Maricopa, AZ to find the cause and repair it. Estimate before any work.",
    serviceType: "Mobile engine repair"
  },
  "automotive-diagnostics": {
    title: "Mobile Car Diagnostics in Maricopa, AZ",
    h1: "Mobile Car Diagnostics in Maricopa, AZ",
    description:
      "Check-engine light on? Mobile car diagnostics from $125 at your home or work in Maricopa, AZ, including a general inspection. Find the real cause first.",
    serviceType: "Mobile car diagnostics"
  },
  "electrical-repair": {
    title: "Mobile Auto Electrician in Maricopa, AZ",
    h1: "Mobile Auto Electrical Repair in Maricopa, AZ",
    description:
      "Car won't start or battery keeps dying? Mobile auto electrical diagnosis and repair in Maricopa, AZ: batteries, starters, alternators, wiring and lights.",
    serviceType: "Mobile auto electrical repair"
  },
  "brake-services": {
    title: "Mobile Brake Repair in Maricopa, AZ",
    h1: "Mobile Brake Repair in Maricopa, AZ",
    description:
      "Squealing, grinding or a soft pedal? Mobile brake inspection, pads, rotors and calipers at your home or work in Maricopa, AZ. Estimate before any work.",
    serviceType: "Mobile brake repair"
  },
  "suspension-steering": {
    title: "Suspension & Steering Repair, Maricopa",
    h1: "Suspension & Steering Repair in Maricopa, AZ",
    description:
      "Clunks, loose steering or uneven tire wear? Mobile suspension and steering repair in Maricopa, AZ: shocks, struts, ball joints, tie rods and bushings.",
    serviceType: "Mobile suspension and steering repair"
  },
  "general-automotive-repair": {
    title: "Mobile Car Maintenance in Maricopa, AZ",
    h1: "Car Maintenance & Repair in Maricopa, AZ",
    description:
      "Fluids, belts, hoses, filters, inspections and everyday repairs at your home or work in Maricopa, Casa Grande and Chandler, AZ. ASE certified mechanic.",
    serviceType: "Mobile vehicle maintenance and repair"
  },
  "battery-starter-alternator": {
    title: "Car Battery & Alternator Repair, Maricopa",
    h1: "Mobile Battery, Starter & Alternator Repair",
    description:
      "Car won't start in Maricopa, AZ? We come to you to test and replace the battery, starter or alternator, so you may not need a tow. Tuesday to Saturday.",
    serviceType: "Mobile battery, starter and alternator replacement"
  },
  "transmission-repair": {
    title: "Transmission Repair in Maricopa, AZ",
    h1: "Transmission Repair & Rebuilds in Maricopa, AZ",
    description:
      "Transmission slipping, leaking or shifting hard in Maricopa, AZ? We test it first, then repair or rebuild it. ASE certified, with an estimate before any work.",
    serviceType: "Transmission repair and rebuilding"
  },
  "pre-purchase-inspection": {
    title: "Pre-Purchase Car Inspection, Maricopa",
    h1: "Mobile Pre-Purchase Car Inspection",
    description:
      "Buying a used car in Maricopa, Casa Grande or Chandler, AZ? An ASE certified mobile mechanic checks it where it's being sold, before you pay for it.",
    serviceType: "Mobile pre-purchase car inspection"
  }
};
