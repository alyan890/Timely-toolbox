/**
 * Longer content for each service page: a symptom guide plus short sections.
 * General vehicle knowledge and confirmed business facts only. No prices,
 * warranties or turnaround times beyond data/business.ts.
 */
export type ServiceGuide = {
  tableTitle: string;
  rows: { symptom: string; cause: string; action: string }[];
  sections: { title: string; text: string }[];
};

export const serviceGuides: Record<string, ServiceGuide> = {
  "engine-repair": {
    tableTitle: "Engine Symptoms and What They Can Mean",
    rows: [
      { symptom: "Flashing check-engine light, shaking", cause: "Active misfire from a coil, spark plug or injector", action: "Stop driving as soon as it's safe" },
      { symptom: "Temperature gauge climbing", cause: "Low coolant, thermostat, water pump, fan or a leak", action: "Pull over and turn the engine off" },
      { symptom: "Oil spots under the vehicle", cause: "Valve cover, oil pan or other worn gasket", action: "Check the oil level and book soon" },
      { symptom: "Rough idle or stalling", cause: "Vacuum leak, dirty throttle body, fuel or sensor fault", action: "Book a diagnosis" },
      { symptom: "Knocking or oil-pressure light", cause: "Low oil or internal wear", action: "Turn the engine off right away" }
    ],
    sections: [
      { title: "How We Find the Cause", text: "We start with your description, then check stored codes, live engine data and the basics: oil, coolant, leaks and connections. Suspected parts are tested before they're replaced. You see what we found and get an estimate before any repair begins." },
      { title: "What Can Be Done at Your Location", text: "Ignition, sensor, gasket, cooling-system and many fuel and air-intake repairs suit a mobile visit. Some jobs, such as removing an engine, need equipment that isn't practical in a driveway. If yours is one of them, we'll tell you." },
      { title: "Repair or Replace?", text: "A major engine repair isn't always worth it. The vehicle's value, its mileage and its overall condition all matter. We'll explain what's wrong and your options, so the decision is yours to make with clear facts." }
    ]
  },
  "automotive-diagnostics": {
    tableTitle: "Dashboard Lights and What to Do",
    rows: [
      { symptom: "Check engine, flashing", cause: "A misfire that can damage the catalytic converter", action: "Stop driving as soon as it's safe" },
      { symptom: "Check engine, steady", cause: "An emissions, fuel, ignition or sensor fault", action: "Book a diagnosis soon" },
      { symptom: "Battery light", cause: "Charging fault, often the alternator, belt or wiring", action: "Avoid long drives; the car may stall" },
      { symptom: "Red oil light", cause: "Low oil pressure or low oil", action: "Turn the engine off right away" },
      { symptom: "ABS light", cause: "Wheel-speed sensor, wiring or ABS module", action: "Brake gently and have it checked" }
    ],
    sections: [
      { title: "What a Mobile Diagnostic Includes", text: "We read the codes, review live data, test the suspected parts and circuits, and carry out a general inspection. Then we explain the cause in plain language and give you an estimate for the repair." },
      { title: "Why It's More Than a Code Scan", text: "A code tells you which system noticed a problem. It doesn't always name the failed part. The same code can come from a bad sensor, a damaged wire or a vacuum leak, so testing comes before parts." },
      { title: "How to Prepare for Your Visit", text: "Write down when the problem happens, which lights come on and any recent repairs. Please don't clear the codes or disconnect the battery first, because that can erase useful data." }
    ]
  },
  "electrical-repair": {
    tableTitle: "Electrical Symptoms and Likely Causes",
    rows: [
      { symptom: "Rapid clicking, won't start", cause: "Weak battery or poor cable connection", action: "Test the battery and connections" },
      { symptom: "Single click, lights stay bright", cause: "Starter, solenoid or its wiring", action: "Test the starter circuit" },
      { symptom: "Battery dead every few days", cause: "Aging battery or a parasitic drain", action: "Test the battery, then trace the drain" },
      { symptom: "Same fuse keeps blowing", cause: "Short circuit or overloaded wiring", action: "Don't fit a larger fuse; have it traced" },
      { symptom: "Lights dim or flicker", cause: "Charging fault, loose ground or bad connection", action: "Have the charging system checked" }
    ],
    sections: [
      { title: "How We Trace a Fault", text: "Electrical repair is a process of elimination. We confirm the symptom, check power and ground, then follow the circuit until we reach the fault. That avoids replacing good parts and hoping the problem goes away." },
      { title: "Repairs Made at the Source", text: "Damaged wires and corroded connectors are repaired where the fault is. A bypass or a bigger fuse can hide the symptom while the real problem gets worse, and it can start a fire." },
      { title: "Trained on Modern Systems", text: "Owner Joshua Corona is ASE certified and completed Ford and Lincoln technical training, from engine fundamentals to high-voltage systems." }
    ]
  },
  "brake-services": {
    tableTitle: "Brake Noises and Symptoms Explained",
    rows: [
      { symptom: "High-pitched squeal", cause: "Pads near the end of their life, or dust and glazing", action: "Book an inspection soon" },
      { symptom: "Grinding metal sound", cause: "Pads worn through to the metal", action: "Stop driving and have it checked" },
      { symptom: "Pedal feels soft or sinks", cause: "Air in the lines, a fluid leak or a failing master cylinder", action: "Don't drive it" },
      { symptom: "Shaking when you brake", cause: "Uneven rotor wear", action: "Book an inspection" },
      { symptom: "Pulls to one side", cause: "Sticking caliper or uneven pad wear", action: "Have it checked soon" }
    ],
    sections: [
      { title: "What We Check", text: "A brake inspection looks at pad thickness, rotor condition, calipers, hoses, lines and fluid. You'll hear what needs attention now and what can safely wait." },
      { title: "Pads, Rotors or Both?", text: "Pads can sometimes be replaced on their own if the rotors are smooth and thick enough. If the rotors are too thin or damaged, new pads won't fix the problem and may wear out early." },
      { title: "Brakes at Your Home or Work", text: "Many brake repairs can be done where the vehicle is parked, as long as the ground is flat and firm and there's room to work around it. That means you don't have to drive on unsafe brakes to reach a shop." }
    ]
  },
  "suspension-steering": {
    tableTitle: "Suspension and Steering Symptoms",
    rows: [
      { symptom: "Clunk over bumps", cause: "Sway-bar link, ball joint, bushing or strut mount", action: "Book an inspection" },
      { symptom: "Steering feels loose", cause: "Worn tie rods, ball joints or steering parts", action: "Avoid driving until it's checked" },
      { symptom: "Car bounces after a bump", cause: "Worn shocks or struts", action: "Book an inspection" },
      { symptom: "Tires worn on one edge", cause: "Alignment, or worn parts that affect it", action: "Find the cause before buying tires" },
      { symptom: "One corner sits low", cause: "Broken spring, failed strut or air-suspension fault", action: "Avoid driving until it's checked" }
    ],
    sections: [
      { title: "How We Inspect It", text: "We check each joint, bushing and mount for play and look for leaks, cracks and broken springs. The noise often travels, so checking every part matters more than guessing from the sound." },
      { title: "Will It Need an Alignment?", text: "Replacing parts such as tie rods, control arms or struts can change the wheel alignment. An alignment needs a special rack, so it's done at an alignment shop after the repair. We'll tell you if yours needs one." },
      { title: "Why It Affects Your Tires and Brakes", text: "Worn suspension lets the tires bounce and scrub. That shortens tire life and can increase your stopping distance, especially on rough roads." }
    ]
  },
  "general-automotive-repair": {
    tableTitle: "Maintenance Items and Why They Matter",
    rows: [
      { symptom: "Engine oil and filter", cause: "Old oil protects less, especially in heat", action: "Check the level monthly" },
      { symptom: "Coolant", cause: "Controls engine heat and prevents corrosion", action: "Check the level before summer" },
      { symptom: "Belts and hoses", cause: "Heat makes rubber crack and swell", action: "Inspect at each service" },
      { symptom: "Engine and cabin air filters", cause: "Dust clogs them sooner on dirt roads", action: "Check more often in dusty areas" },
      { symptom: "Tires", cause: "Heat and low pressure raise the risk of a blowout", action: "Check pressure monthly, when cold" }
    ],
    sections: [
      { title: "Maintenance for Arizona Driving", text: "Heat, dust and stop-and-go traffic are hard on a vehicle. Many owner's manuals list these as severe conditions and give a shorter service schedule for them. We can help you work out which schedule fits." },
      { title: "Service Without the Waiting Room", text: "We come to your home or workplace, so routine service can happen while you get on with your day. While we're there, we can look at anything else that's been bothering you." },
      { title: "Keep a Record", text: "Keep every receipt and note the mileage. A clear service history helps you spot what's due, and it helps when you sell the vehicle." }
    ]
  },
  "battery-starter-alternator": {
    tableTitle: "Battery, Starter or Alternator?",
    rows: [
      { symptom: "Slow cranking, dim lights", cause: "Battery, or corroded terminals", action: "Test the battery and clean connections" },
      { symptom: "One click, bright lights", cause: "Starter or its wiring", action: "Test the starter circuit" },
      { symptom: "Starts with a jump, then dies", cause: "Alternator or belt", action: "Test the charging system" },
      { symptom: "Battery light while driving", cause: "Alternator, belt or charging wiring", action: "Head somewhere safe; it may stall" },
      { symptom: "Dead after sitting overnight", cause: "Old battery or a parasitic drain", action: "Test the battery, then look for a drain" }
    ],
    sections: [
      { title: "We Test Before We Replace", text: "A weak battery, a bad starter and a failing alternator can look alike. Testing all three, plus the cables between them, shows which part has failed. That way you don't buy a battery when you needed an alternator." },
      { title: "You Don't Need a Tow", text: "The vehicle doesn't have to run for us to work on it. Tell us where it's parked, what happens when you turn the key and what the lights do, and we'll check availability." },
      { title: "Batteries and Arizona Heat", text: "Heat shortens battery life. Once a battery is about two years old, have it tested, ideally before summer. Our battery guide explains the warning signs and how to make one last longer." }
    ]
  },
  "transmission-repair": {
    tableTitle: "What Is Your Transmission Telling You?",
    rows: [
      { symptom: "Revs rise but speed doesn't", cause: "Low fluid or worn clutches inside", action: "Stop driving it and have it tested" },
      { symptom: "Hard or late shifts", cause: "Fluid, a solenoid, a sensor or internal wear", action: "Read the codes before choosing a repair" },
      { symptom: "Red or brown fluid under the car", cause: "A pan gasket, seal or cooler line", action: "Fix the leak before the fluid runs low" },
      { symptom: "Slow to go into Drive or Reverse", cause: "Low fluid, low pressure or worn parts", action: "Check the fluid and pressure first" },
      { symptom: "No drive in any gear", cause: "Internal failure, a linkage or an axle", action: "Leave it parked and call us" }
    ],
    sections: [
      { title: "Repair, Rebuild or Replace?", text: "A leak, sensor or solenoid can often be repaired without a rebuild. A rebuild means taking the transmission apart and replacing the worn parts inside. Replacing it means fitting another unit. We'll explain which options make sense for your vehicle and what each would cost." },
      { title: "Where the Work Happens", text: "We can come to you for the first diagnosis. Removing and rebuilding a transmission is a bigger job, and where it's done depends on the vehicle and the space available. We'll agree the plan, the time needed and the estimate with you before work starts." },
      { title: "Don't Keep Driving a Slipping Transmission", text: "Slipping makes heat, and heat wears a transmission out faster. In Arizona, towing and summer traffic add even more. Stopping early can be the difference between a smaller repair and a full rebuild." }
    ]
  },
  "pre-purchase-inspection": {
    tableTitle: "Red Flags When You View a Used Car",
    rows: [
      { symptom: "Engine already warm when you arrive", cause: "The seller may be hiding a hard cold start", action: "Ask to see it started cold" },
      { symptom: "No warning lights when you turn the key", cause: "A bulb or the dash may have been tampered with", action: "Lights should come on briefly, then go out" },
      { symptom: "Codes were just cleared", cause: "A fault may come back after you buy it", action: "Scan it and ask what was repaired" },
      { symptom: "Uneven tire wear", cause: "Worn suspension, poor alignment or past damage", action: "Have the steering and suspension checked" },
      { symptom: "Seller won't allow an inspection", cause: "There may be a problem they know about", action: "Be ready to walk away" }
    ],
    sections: [
      { title: "How It Works", text: "Agree a time and place with the seller first, and get their permission for the inspection. Then send us the year, make, model, mileage and address. We need the keys, flat ground and room to work around the car." },
      { title: "What We Can't See", text: "An inspection shows the car's condition that day. We don't take the engine or transmission apart, so it can't promise that nothing will fail later. It does help you avoid obvious problems and make a better decision." },
      { title: "Check the Paperwork Too", text: "Make sure the seller's name is on the title, and look up the vehicle history with the VIN. In the Phoenix testing area, ask about emissions as well, because a check-engine light can cause a failed test." }
    ]
  }
};
