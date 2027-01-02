import { business } from "@/data/business";

export type Faq = { question: string; answer: string };

const { laborRatePerHour, diagnosticsFrom, travelFeePerMile } = business.pricing;

/** Homepage questions about the business as a whole. */
export const homeFaqs: Faq[] = [
  {
    question: "Is there a mobile mechanic in Maricopa, AZ?",
    answer:
      "Yes. The Timely Toolbox is a mobile mechanic based in Maricopa. We come to your home, workplace or job site, Tuesday to Saturday, 7 AM to 5 PM, by appointment."
  },
  {
    question: "How much does a mobile mechanic cost in Maricopa?",
    answer: `Our diagnostics start at $${diagnosticsFrom} and include a general inspection. Labor is $${laborRatePerHour} per hour. You get an estimate before any repair begins.`
  },
  {
    question: "What can a mobile mechanic fix?",
    answer:
      "Many common jobs, including diagnostics, brakes, batteries, starters, electrical faults, suspension, engine repairs and maintenance. If a job needs equipment we can't bring to you, we'll tell you."
  },
  {
    question: "Are you certified?",
    answer:
      "Yes. Owner Joshua Corona is ASE certified, holds 25+ technical certifications, and is Ford and Lincoln trained. The Maricopa community voted us a Top 3 automotive repair business in 2025 and 2026."
  }
];

/**
 * Questions shown on each service page. Answers use only facts the owner has
 * confirmed plus general vehicle knowledge: no warranty, turnaround or
 * fixed-price promises.
 */
export const serviceFaqs: Record<string, Faq[]> = {
  "engine-repair": [
    {
      question: "Can you repair my engine at my home or workplace?",
      answer:
        "Yes. We're a mobile service, so we come to you for engine diagnosis and repair. Tell us what the engine is doing and where the vehicle is parked, and we'll confirm what can be done on-site."
    },
    {
      question: "Is it safe to drive with the check-engine light on?",
      answer:
        "If the light is flashing, stop driving as soon as it's safe. A flashing light usually means a misfire that can damage the catalytic converter. If the light is steady and the vehicle drives normally, have it checked soon."
    },
    {
      question: "What should I do if my engine overheats?",
      answer:
        "Pull over safely, turn the engine off and let it cool. Never open a hot radiator cap. Driving an overheating engine can cause serious damage, so have the cause found before you drive it again."
    },
    {
      question: "How much does engine repair cost?",
      answer: `It depends on the cause. Diagnostics start at $${diagnosticsFrom} and labor is $${laborRatePerHour} per hour. You get an estimate before any repair work begins.`
    }
  ],
  "automotive-diagnostics": [
    {
      question: "How much does a mobile diagnostic cost?",
      answer: `Diagnostics start at $${diagnosticsFrom} and include a general inspection of your vehicle. If a repair is needed, you get an estimate before work begins.`
    },
    {
      question: "Do you come to me for diagnostics?",
      answer:
        "Yes. We bring the diagnostic equipment to your home or workplace in Maricopa, Casa Grande, Chandler and surrounding communities, so you don't have to drive or tow a vehicle that isn't running right."
    },
    {
      question: "Isn't reading the trouble code enough?",
      answer:
        "Usually not. A code points to the system with a problem, not always the part that failed. We use live data and hands-on testing to confirm the cause before replacing anything."
    },
    {
      question: "Can you find a problem that comes and goes?",
      answer:
        "Intermittent problems can be tracked down, but they take more care. It helps to note when it happens: hot or cold, at what speed, and which warning lights come on. Include those details in your request."
    }
  ],
  "electrical-repair": [
    {
      question: "My car won't start. Can you come to me?",
      answer:
        "Yes. We're a mobile service, so the vehicle doesn't need to be running. Text or call with your location and what happens when you turn the key, and we'll check availability."
    },
    {
      question: "Is it the battery, the alternator or the starter?",
      answer:
        "Clicking or slow cranking often points to a weak battery or poor connection. A battery that keeps dying while you drive can mean a charging problem. The symptoms overlap, so we test all three before replacing parts."
    },
    {
      question: "Why does my battery keep dying overnight?",
      answer:
        "Something may be drawing power while the vehicle is off, which is called a parasitic drain. An aging battery can cause the same symptom. We test the battery first, then trace the circuit that's draining it."
    },
    {
      question: "How much does electrical diagnosis cost?",
      answer: `Diagnostics start at $${diagnosticsFrom} and include a general inspection. Wiring faults can take time to trace, so you get an estimate before any repair begins.`
    }
  ],
  "brake-services": [
    {
      question: "Can you do my brakes at my home or workplace?",
      answer:
        "Yes. We bring the tools to you for brake inspection and repair. Send your vehicle's year, make and model along with where it's parked, and we'll confirm a time."
    },
    {
      question: "How do I know if I need new brakes?",
      answer:
        "Common signs are squealing, grinding, vibration when you brake, a soft pedal or a brake warning light. Grinding often means the pads are worn through, so have it checked right away."
    },
    {
      question: "Do I need new rotors when I replace the pads?",
      answer:
        "Not always. It depends on the thickness and condition of the rotors. We inspect them and explain what needs attention now and what can wait."
    },
    {
      question: "How much does a brake job cost?",
      answer: `The price depends on your vehicle and the parts it needs. Labor is $${laborRatePerHour} per hour, and you get an estimate before work begins.`
    }
  ],
  "suspension-steering": [
    {
      question: "What does a clunk over bumps mean?",
      answer:
        "It often means a worn part, such as a sway-bar link, ball joint, bushing or strut mount. We check each part for play to find the one making the noise."
    },
    {
      question: "Is it safe to drive with loose steering?",
      answer:
        "Loose or wandering steering should be checked before you keep driving. Worn tie rods or ball joints can fail, and that can mean losing control of the vehicle."
    },
    {
      question: "Why are my tires wearing unevenly?",
      answer:
        "Worn suspension parts, poor alignment and incorrect tire pressure are the usual causes. Finding the cause first helps you avoid ruining the next set of tires."
    },
    {
      question: "Can suspension work be done on-site?",
      answer:
        "We come to you to inspect the vehicle and handle suspension and steering repairs. Tell us your vehicle and where it's parked, and we'll confirm what can be done at your location."
    }
  ],
  "general-automotive-repair": [
    {
      question: "Do you offer mobile oil changes?",
      answer:
        "Not as a visit on their own. If we're already coming to you for another repair, ask when you book and we may be able to change the oil during the same visit."
    },
    {
      question: "How should I prepare my car for Arizona heat?",
      answer:
        "Have the battery, coolant, belts, hoses and tires checked before summer. Heat is hard on all of them, especially the battery."
    },
    {
      question: "Do you maintain business vehicles?",
      answer:
        "Yes. We service fleet and commercial vehicles on-site at your location, including scheduled maintenance. See our Fleet Services page or send a request to get started."
    }
  ],
  "battery-starter-alternator": [
    {
      question: "Can you replace a car battery at my home or work?",
      answer:
        "Yes. We come to you, test the battery first and replace it if it has failed. Send your vehicle's year, make, model and engine so we can confirm the right battery."
    },
    {
      question: "How do I know if it's the battery or the alternator?",
      answer:
        "If the car starts with a jump but soon dies again, or the battery light is on while you drive, the alternator is a likely cause. If it only struggles to start, suspect the battery. A test confirms it."
    },
    {
      question: "Can I drive with the battery light on?",
      answer:
        "Only as far as you need to reach a safe place. The light usually means the battery isn't being charged, so the car can stall once the battery runs down."
    },
    {
      question: "How long do batteries last in Arizona?",
      answer:
        "Often around two to three years, because heat wears them out faster. Have yours tested once it's about two years old, then every year."
    }
  ],
  "transmission-repair": [
    {
      question: "Do you rebuild transmissions?",
      answer:
        "Yes. Transmission rebuilds are one of our most common jobs. Send your vehicle's year, make, model and engine, plus what it's doing, and we'll tell you the next step."
    },
    {
      question: "How much does a transmission rebuild cost?",
      answer:
        "It depends on the vehicle, the type of transmission and what has worn out, so we don't quote a rebuild without testing it first. Diagnostics start at $125, and you get an estimate before any repair."
    },
    {
      question: "Does a slipping transmission always need a rebuild?",
      answer:
        "No. Low fluid, a leak, a sensor or a solenoid can cause similar problems. Testing shows whether a smaller repair will fix it."
    },
    {
      question: "Can I drive with a slipping transmission?",
      answer:
        "It's best not to. Slipping creates heat that can damage it further, and the vehicle could lose drive in traffic. Park it somewhere safe and have it checked."
    }
  ],
  "pre-purchase-inspection": [
    {
      question: "Can you inspect a car at the seller's home or a dealership?",
      answer:
        "Yes, as long as the seller agrees and there's safe, flat space to work. Ask them before you book, then send us the address and the vehicle's details."
    },
    {
      question: "How much does a pre-purchase inspection cost?",
      answer: `Tell us the vehicle and where it is, and we'll confirm the price before you book. Travel outside Maricopa, Casa Grande and Chandler is $${business.pricing.travelFeePerMile} per mile.`
    },
    {
      question: "Do I need to be there?",
      answer:
        "It helps, because you can see what we find and ask questions. If you can't make it, tell us when you book and we'll agree how to reach you."
    },
    {
      question: "Does Arizona law protect me if a used car breaks down?",
      answer:
        "It depends who sold it. Arizona law gives most used cars bought from a dealer a basic warranty for 15 days or 500 miles, whichever comes first. It doesn't cover problems you agreed to in writing, and the rule is for dealers, not private sellers. This is general information, not legal advice."
    }
  ]
};
