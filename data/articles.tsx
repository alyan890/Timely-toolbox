import Link from "next/link";
import type { ReactNode } from "react";
import { business } from "@/data/business";

const { diagnosticsFrom, laborRatePerHour, travelFeePerMile } = business.pricing;

export type Article = {
  slug: string;
  /** Search title: keep under about 40 characters. */
  seoTitle: string;
  title: string;
  description: string;
  /** Direct answer shown first, for readers and AI answers. */
  answer: string;
  topic: string;
  image: string;
  imageAlt: string;
  published: string;
  modified: string;
  /** Service pages this article supports (slugs). */
  relatedServices: string[];
  body: ReactNode;
};

/**
 * Car care articles. Rules: one search topic per article, only facts the owner
 * confirmed or general vehicle knowledge, link the source for outside claims,
 * and update `modified` only when the content really changes.
 */
export const articles: Article[] = [
  {
    slug: "mobile-mechanic-cost-arizona",
    seoTitle: "How Much Does a Mobile Mechanic Cost?",
    title: "How Much Does a Mobile Mechanic Cost in Arizona?",
    description:
      "What a mobile mechanic costs in Arizona, using our real prices: diagnostics from $125 and $125 per hour labor. See what changes the bill and what to ask.",
    answer: `It depends on the mechanic and the repair. At The Timely Toolbox, diagnostics start at $${diagnosticsFrom} with a general inspection included, labor is $${laborRatePerHour} per hour, and a $${travelFeePerMile} per mile travel fee applies only outside our primary service areas. You get an estimate before any repair begins.`,
    topic: "Costs",
    image: "/images/owner-at-work.webp",
    imageAlt: "Joshua Corona, owner of The Timely Toolbox, at work on a vehicle",
    published: "2026-12-26",
    modified: "2026-12-26",
    relatedServices: ["automotive-diagnostics", "brake-services", "general-automotive-repair"],
    body: (
      <>
        <h2>What you pay for</h2>
        <p>Most mobile repair bills have four parts. Ask about each one before you book, with any mechanic.</p>
        <ul>
          <li>
            <strong>Diagnosis.</strong> Finding the cause of the problem. Ours starts at ${diagnosticsFrom} and includes a
            general inspection.
          </li>
          <li>
            <strong>Labor.</strong> The time the repair takes. Our rate is ${laborRatePerHour} per hour.
          </li>
          <li>
            <strong>Parts.</strong> This varies the most. The same job can need very different parts from one vehicle to
            the next.
          </li>
          <li>
            <strong>Travel.</strong> Some mechanics charge a trip fee. We charge ${travelFeePerMile} per mile outside our
            primary areas of Maricopa, Casa Grande and Chandler.
          </li>
        </ul>

        <h2>A simple example</h2>
        <p>
          Say the cause is already known and the repair takes two hours. At ${laborRatePerHour} per hour, labor comes to $
          {laborRatePerHour * 2}, plus the cost of parts. This is only an example. Your estimate depends on your vehicle
          and what it needs.
        </p>

        <h2>Is a mobile mechanic cheaper than a shop?</h2>
        <p>
          Sometimes, but not always. Hourly rates can be similar. The savings often come from what you avoid: a tow, a
          ride to and from the shop, and time away from work. If your vehicle isn&apos;t safe to drive, skipping the tow
          can make a real difference.
        </p>
        <p>
          A shop can be the better choice for work that needs a lift or large equipment, such as a wheel alignment.
          Bigger jobs such as a <Link href="/services/transmission-repair">transmission rebuild</Link> need more planning
          than a normal visit. A good mobile mechanic will explain where and how the work would be done.
        </p>

        <h2>Why paying for a diagnosis can save money</h2>
        <p>
          Replacing parts on a guess gets expensive quickly. If a warning light could have three causes, a guess might
          mean buying two parts you didn&apos;t need. A{" "}
          <Link href="/services/automotive-diagnostics">proper diagnosis</Link> tests the system first, so you pay for the
          repair that fixes the problem.
        </p>

        <h2>Questions to ask before you book</h2>
        <ol>
          <li>What does the diagnostic fee include?</li>
          <li>What is the hourly labor rate?</li>
          <li>Is there a travel fee for my address?</li>
          <li>Will I get an estimate before any repair starts?</li>
          <li>What happens if you find something else wrong?</li>
        </ol>

        <h2>How to get an accurate estimate</h2>
        <p>
          Send the year, make, model and engine, what the vehicle is doing, when it started, and any warning lights. A
          short video of a noise helps too. The more detail you give, the fewer surprises there are.
        </p>
      </>
    )
  },
  {
    slug: "what-can-a-mobile-mechanic-fix",
    seoTitle: "What Can a Mobile Mechanic Fix?",
    title: "What a Mobile Mechanic Can and Can't Fix",
    description:
      "A mobile mechanic can fix many common problems at your home or work, but not everything. See which jobs suit a mobile visit and which ones need a shop.",
    answer:
      "A mobile mechanic can handle most diagnostics, brakes, batteries, starters, alternators, electrical faults, maintenance and many engine and suspension repairs where the vehicle is parked. Wheel alignments, tire mounting, bodywork and jobs that need a lift, such as removing an engine, usually belong in a shop.",
    topic: "Mobile repair",
    image: "/images/real-brakes.webp",
    imageAlt: "Brake rotor and caliper on a vehicle during a brake job",
    published: "2026-12-26",
    modified: "2026-12-26",
    relatedServices: ["brake-services", "engine-repair", "suspension-steering", "battery-starter-alternator"],
    body: (
      <>
        <h2>Mobile or shop? A quick guide</h2>
        <table>
          <thead>
            <tr>
              <th scope="col">Job</th>
              <th scope="col">Mobile visit?</th>
              <th scope="col">Why</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Warning lights and diagnostics</td>
              <td>Yes</td>
              <td>The test equipment is portable</td>
            </tr>
            <tr>
              <td>Battery, starter, alternator</td>
              <td>Usually</td>
              <td>The car doesn&apos;t need to run, but some are hard to reach</td>
            </tr>
            <tr>
              <td>Brake pads and rotors</td>
              <td>Usually</td>
              <td>Needs flat, firm ground and room to work</td>
            </tr>
            <tr>
              <td>Filters, belts, hoses and fluid checks</td>
              <td>Yes</td>
              <td>Few tools needed, done where you park</td>
            </tr>
            <tr>
              <td>Shocks, struts, steering parts</td>
              <td>Often</td>
              <td>Depends on the vehicle, and an alignment may follow</td>
            </tr>
            <tr>
              <td>Leaks, sensors, misfires</td>
              <td>Often</td>
              <td>Depends on how much has to come apart</td>
            </tr>
            <tr>
              <td>Wheel alignment, tire mounting</td>
              <td>Usually not</td>
              <td>Needs special machines</td>
            </tr>
            <tr>
              <td>Engine or transmission removal</td>
              <td>Not in a normal visit</td>
              <td>
                Needs planning, space and heavy equipment. We do{" "}
                <Link href="/services/transmission-repair">transmission rebuilds</Link>, so ask us first
              </td>
            </tr>
            <tr>
              <td>Bodywork and paint</td>
              <td>No</td>
              <td>That&apos;s work for a body shop</td>
            </tr>
          </tbody>
        </table>
        <p>
          This is a general guide. The same repair can be simple on one vehicle and a major job on another, so the year,
          make, model and engine matter.
        </p>

        <h2>Jobs that suit a mobile visit best</h2>
        <h3>The car won&apos;t start</h3>
        <p>
          This is where a mobile mechanic helps most. The{" "}
          <Link href="/services/battery-starter-alternator">battery, starter and alternator</Link> can be tested where the
          car sits, so you may not need a tow at all.
        </p>
        <h3>You don&apos;t know what&apos;s wrong</h3>
        <p>
          A <Link href="/services/automotive-diagnostics">mobile diagnosis</Link> finds the cause first. If the repair
          turns out to need a shop, you&apos;ll know what to ask for and won&apos;t be guessing.
        </p>
        <h3>It isn&apos;t safe to drive</h3>
        <p>
          Grinding <Link href="/services/brake-services">brakes</Link> or loose steering shouldn&apos;t be driven to a shop.
          Having it checked where it&apos;s parked is the safer choice.
        </p>

        <h2>What the mechanic needs from your location</h2>
        <ul>
          <li>Flat, firm ground such as concrete or asphalt. Gravel and slopes can make it unsafe to lift a vehicle.</li>
          <li>Room to open the doors and hood and to work around the vehicle</li>
          <li>Permission, if you rent or want the work done in an office lot or apartment complex</li>
          <li>The keys, and a way to reach you to approve the estimate</li>
        </ul>
        <p>
          In summer, a shaded spot or an early appointment makes the work safer for everyone.
        </p>

        <h2>When we&apos;ll tell you to use a shop</h2>
        <p>
          If a job needs equipment we can&apos;t bring, or it can&apos;t be done safely where the vehicle is, we&apos;ll say
          so. You&apos;ll still know what&apos;s wrong, which makes it easier to compare quotes.
        </p>

        <h2>Not sure about your repair?</h2>
        <p>
          Send the year, make, model and engine, what the vehicle is doing and where it&apos;s parked. A photo or short
          video helps. For prices, see our guide to{" "}
          <Link href="/blog/mobile-mechanic-cost-arizona">what a mobile mechanic costs in Arizona</Link>.
        </p>
      </>
    )
  },
  {
    slug: "fleet-maintenance-schedule-work-trucks",
    seoTitle: "Fleet Maintenance Schedule for Trucks",
    title: "A Simple Fleet Maintenance Schedule for Work Trucks",
    description:
      "A simple fleet maintenance schedule for work trucks and vans in Arizona: what drivers check each week, what to check monthly and what to plan before summer.",
    answer:
      "Have drivers do a quick walk-around every week and check fluids and tire pressure every month. Follow each owner's manual for oil and other services, using the severe-duty schedule if your trucks tow, idle a lot or work in heat and dust. In Arizona, add a full check of batteries, cooling systems and tires before summer.",
    topic: "Fleet care",
    image: "/images/aftermarket-intake-install.webp",
    imageAlt: "Engine bay of a diesel pickup truck with a red Banks intake installed",
    published: "2026-12-26",
    modified: "2026-12-26",
    relatedServices: ["general-automotive-repair", "brake-services", "automotive-diagnostics"],
    body: (
      <>
        <h2>The schedule at a glance</h2>
        <table>
          <thead>
            <tr>
              <th scope="col">When</th>
              <th scope="col">What to check</th>
              <th scope="col">Who</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Every week</td>
              <td>Lights, tires, leaks, warning lights, mirrors and wipers</td>
              <td>Driver</td>
            </tr>
            <tr>
              <td>Every month</td>
              <td>Tire pressure when cold, oil level, coolant level, washer fluid</td>
              <td>Driver or manager</td>
            </tr>
            <tr>
              <td>Each oil service</td>
              <td>Brakes, belts, hoses, air filter, battery terminals, steering and suspension</td>
              <td>Mechanic</td>
            </tr>
            <tr>
              <td>Before summer</td>
              <td>Battery test, cooling system, belts, hoses, tires, air conditioning</td>
              <td>Mechanic</td>
            </tr>
            <tr>
              <td>Once a year</td>
              <td>Full inspection, and a review of repair costs for each vehicle</td>
              <td>Mechanic and manager</td>
            </tr>
          </tbody>
        </table>
        <p>
          Use this as a starting point. The owner&apos;s manual for each vehicle always comes first. Some commercial
          vehicles also have legal inspection and record rules, so check which ones apply to yours.
        </p>

        <h2>Normal or severe duty?</h2>
        <p>
          Many owner&apos;s manuals include two schedules. The severe one calls for more frequent service. Work trucks often
          belong on it, because it usually covers conditions like these:
        </p>
        <ul>
          <li>Towing or carrying heavy loads</li>
          <li>Long periods of idling at job sites</li>
          <li>Very hot weather</li>
          <li>Dusty or unpaved roads</li>
          <li>Lots of short trips</li>
        </ul>
        <p>
          Idling matters because the engine is wearing while the mileage stays the same. If your trucks idle for hours,
          track engine hours as well as miles if the vehicle shows them.
        </p>

        <h2>A two-minute check for drivers</h2>
        <ol>
          <li>Walk around the vehicle and look at all four tires.</li>
          <li>Look underneath for fresh spots or drips.</li>
          <li>Test the headlights, brake lights and turn signals.</li>
          <li>Start it and note any warning lights that stay on.</li>
          <li>Listen for new noises when you brake or turn.</li>
          <li>Report problems the same day, even small ones.</li>
        </ol>
        <p>
          The last step matters most. Drivers usually notice a problem first, so make it easy to report: one phone number,
          one group chat or one shared form.
        </p>

        <h2>Before an Arizona summer</h2>
        <p>
          Heat is hard on batteries, tires, belts and cooling systems. Plan these checks for spring, before the first very
          hot week. Our guide to <Link href="/blog/car-battery-life-arizona-heat">battery life in Arizona</Link> explains
          why testing a battery at about two years old is worth it.
        </p>

        <h2>Keep one record for each vehicle</h2>
        <p>A simple spreadsheet is enough for most small fleets. For each vehicle, keep:</p>
        <ul>
          <li>Year, make, model, engine, VIN and plate</li>
          <li>Date and mileage of every service</li>
          <li>What was found, what was fixed and what was put off</li>
          <li>The cost of each repair</li>
          <li>When the next service is due</li>
        </ul>
        <p>
          After a year, you&apos;ll see which vehicles cost the most to keep. That makes it easier to decide when to repair
          and when to replace.
        </p>

        <h2>Plan service around the work</h2>
        <p>
          Don&apos;t take every truck off the road at once. Stagger the services, and use the times when vehicles are
          already parked. With <Link href="/fleet-services">mobile fleet service</Link>, the work happens at your yard,
          business or job site, so nobody has to drop off a truck and find a ride back.
        </p>

        <h2>Want help setting it up?</h2>
        <p>
          Send us a list of your vehicles with the mileage and any known problems. We serve Maricopa, Casa Grande, Chandler
          and nearby communities, whether you run one work truck or several.{" "}
          <Link href="/contact?service=fleet#appointment">Request fleet service</Link> and we&apos;ll talk through what each
          vehicle needs.
        </p>
      </>
    )
  },
  {
    slug: "battery-starter-or-alternator",
    seoTitle: "Battery, Starter or Alternator? Signs",
    title: "Is It the Battery, Starter or Alternator? How to Tell",
    description:
      "Bad battery, starter or alternator? Compare the signs, see what a jump-start tells you, and learn two simple voltage checks before you pay for a new part.",
    answer:
      "If the car cranks slowly or clicks fast, suspect the battery. If it clicks once and the lights stay bright, suspect the starter. If it starts with a jump but dies soon after, or the battery light is on while you drive, suspect the alternator. Loose or corroded cables can copy all three, so test before you buy a part.",
    topic: "Troubleshooting",
    image: "/images/real-general-repair.webp",
    imageAlt: "Technician working under the hood of a red Lincoln",
    published: "2027-01-01",
    modified: "2027-01-01",
    relatedServices: ["battery-starter-alternator", "electrical-repair", "automotive-diagnostics"],
    body: (
      <>
        <h2>What each part does</h2>
        <ul>
          <li>
            <strong>Battery:</strong> stores the power that starts the car.
          </li>
          <li>
            <strong>Starter:</strong> the electric motor that turns the engine over when you turn the key.
          </li>
          <li>
            <strong>Alternator:</strong> recharges the battery and runs the electrics while the engine is on.
          </li>
        </ul>

        <h2>Compare the signs</h2>
        <table>
          <thead>
            <tr>
              <th scope="col">What you notice</th>
              <th scope="col">Most likely</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Slow cranking, worst in the morning</td>
              <td>Battery</td>
            </tr>
            <tr>
              <td>Fast clicking and dim lights</td>
              <td>Battery or its cables</td>
            </tr>
            <tr>
              <td>One click, lights stay bright</td>
              <td>Starter or its wiring</td>
            </tr>
            <tr>
              <td>Starts sometimes, and other times does nothing</td>
              <td>Starter, its wiring or a loose connection</td>
            </tr>
            <tr>
              <td>Grinding when you turn the key</td>
              <td>Starter gear or flywheel teeth. Stop trying to start it</td>
            </tr>
            <tr>
              <td>Battery light on while driving</td>
              <td>Alternator, its belt or the charging wiring</td>
            </tr>
            <tr>
              <td>Lights dim at idle and brighten when you rev</td>
              <td>Alternator, belt or a weak battery</td>
            </tr>
            <tr>
              <td>A new battery keeps going flat</td>
              <td>Alternator, or something drawing power while parked</td>
            </tr>
          </tbody>
        </table>
        <p>
          Want more on the sounds? See <Link href="/blog/car-wont-start-clicking">what the clicking means</Link>.
        </p>

        <h2>What a jump-start tells you</h2>
        <ul>
          <li>
            <strong>It starts and keeps running:</strong> the battery was low. It may be worn out, or a light may have been
            left on.
          </li>
          <li>
            <strong>It starts, then dies soon after:</strong> the alternator may not be charging.
          </li>
          <li>
            <strong>It still only clicks once:</strong> look at the starter, its wiring or the cable connections.
          </li>
        </ul>
        <p>
          Follow the steps in your owner&apos;s manual, and never jump a battery that is cracked, leaking or swollen.
        </p>

        <h2>Two voltage checks</h2>
        <p>
          If you have a multimeter and feel comfortable using it, set it to DC volts and touch the red lead to the positive
          terminal and the black lead to the negative. This is for regular 12-volt batteries only. Stay away from orange
          high-voltage cables on hybrids and electric cars, and keep hands, hair and sleeves clear of moving belts and
          fans.
        </p>
        <table>
          <thead>
            <tr>
              <th scope="col">When</th>
              <th scope="col">Typical reading</th>
              <th scope="col">If it&apos;s lower</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Engine off for a few hours</td>
              <td>About 12.4 to 12.6 volts</td>
              <td>The battery is low or wearing out</td>
            </tr>
            <tr>
              <td>Engine running</td>
              <td>About 13.7 to 14.7 volts</td>
              <td>The alternator, belt or wiring may not be charging it</td>
            </tr>
          </tbody>
        </table>
        <p>
          These are guides, not a final answer. Some newer cars change their charging voltage on purpose, and a weak battery
          can still show a good number until it&apos;s put under load.
        </p>

        <h2>Don&apos;t unplug the battery while the engine is running</h2>
        <p>
          You may hear this old trick for testing an alternator. Don&apos;t do it. It can cause a voltage spike that damages
          the car&apos;s electronics.
        </p>

        <h2>Can you keep driving?</h2>
        <ul>
          <li>
            <strong>Battery light on:</strong> only as far as a safe place. The car can stall when the battery runs down.
          </li>
          <li>
            <strong>Weak battery:</strong> it may run fine, then leave you stuck at the next stop.
          </li>
          <li>
            <strong>Bad starter:</strong> once the engine is running it usually drives normally, but it may not start again
            after you turn it off.
          </li>
        </ul>

        <h2>Why it&apos;s worth testing all three</h2>
        <p>
          These parts depend on each other. A bad alternator can drain a good battery, and a corroded cable can make a good
          starter look dead. In Arizona, <Link href="/blog/car-battery-life-arizona-heat">heat wears batteries out early</Link>,
          so the battery is a common cause, but not the only one.
        </p>
        <p>
          We can <Link href="/services/battery-starter-alternator">test the battery, starter and alternator</Link> where your
          car is parked in Maricopa, Casa Grande and Chandler. Diagnostics start at ${diagnosticsFrom}, and you get an
          estimate before any repair. Tell us what you heard, what the lights did and how old the battery is.
        </p>
      </>
    )
  },
  {
    slug: "car-wont-start-clicking",
    seoTitle: "Car Won't Start, Just Clicks? Causes",
    title: "Car Won't Start and Just Clicks? What the Sound Means",
    description:
      "Car won't start but clicks, or the lights come on? Learn what each sound points to, what you can safely check yourself and when to call a mobile mechanic.",
    answer:
      "Rapid clicking usually means a weak battery or a poor battery connection. A single click often points to the starter or its wiring. If the engine cranks normally but won't run, the battery probably isn't the problem, and fuel, spark or a sensor may be.",
    topic: "Troubleshooting",
    image: "/images/real-electrical.webp",
    imageAlt: "Vehicle wiring harness opened up for electrical repair",
    published: "2026-12-26",
    modified: "2026-12-26",
    relatedServices: ["battery-starter-alternator", "electrical-repair", "automotive-diagnostics"],
    body: (
      <>
        <h2>What the sound tells you</h2>
        <p>
          Turn the key or press the start button once and listen. These are clues, not proof, but they narrow things
          down.
        </p>
        <table>
          <thead>
            <tr>
              <th scope="col">What happens</th>
              <th scope="col">Common causes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Rapid clicking, dim lights</td>
              <td>Weak or dead battery, loose or corroded battery cables</td>
            </tr>
            <tr>
              <td>One click, lights stay bright</td>
              <td>Starter, starter solenoid or its wiring</td>
            </tr>
            <tr>
              <td>No click, lights work</td>
              <td>Shifter not fully in Park, key or anti-theft problem, starter circuit</td>
            </tr>
            <tr>
              <td>Nothing at all, no lights</td>
              <td>Dead battery, disconnected cable or a main fuse</td>
            </tr>
            <tr>
              <td>Cranks normally but won&apos;t run</td>
              <td>Fuel, spark, a sensor or the anti-theft system</td>
            </tr>
          </tbody>
        </table>

        <h2>What you can safely check</h2>
        <ol>
          <li>Make sure the shifter is fully in Park, or press the clutch all the way down.</li>
          <li>Try starting in Neutral with your foot on the brake.</li>
          <li>If you have a push-button start, hold the key fob close to the button. Its battery may be weak.</li>
          <li>With the vehicle off, look for loose battery cables or white or green buildup on the terminals.</li>
          <li>Check whether a door, trunk or dome light was left on.</li>
        </ol>

        <h2>Should you jump-start it?</h2>
        <p>
          If the clicking is rapid and the lights are dim, a jump-start may get you going. Follow the steps in your
          owner&apos;s manual, because the connection points differ between vehicles. Don&apos;t try to jump a battery
          that is cracked, leaking or swollen.
        </p>
        <p>
          If the vehicle starts, don&apos;t assume it&apos;s fixed. The battery may be worn out, or the alternator may not
          be charging it. Here&apos;s{" "}
          <Link href="/blog/battery-starter-or-alternator">how to tell which part is at fault</Link>.
        </p>

        <h2>Stuck in the Arizona heat?</h2>
        <p>
          In summer, look after yourself first. Get into shade or an air-conditioned building, drink water, and never
          wait in a closed car with children or pets. If you&apos;re on the roadside or in danger, call for emergency or
          roadside help right away.
        </p>

        <h2>When to call a mechanic</h2>
        <p>
          Call if a jump-start doesn&apos;t work, the problem comes back, or the engine cranks but won&apos;t run. Because
          the vehicle can&apos;t be driven, a <Link href="/services/electrical-repair">mobile electrical diagnosis</Link>{" "}
          can save you a tow. Tell us what you heard and what the lights did. It helps us bring the right equipment.
        </p>
      </>
    )
  },
  {
    slug: "car-battery-life-arizona-heat",
    seoTitle: "How Long Do Car Batteries Last in AZ?",
    title: "How Long Do Car Batteries Last in Arizona?",
    description:
      "Arizona heat can wear out a car battery in about two years. Learn the warning signs, when to test it, how to make it last and when it's not the battery.",
    answer:
      "Often only around two to three years, because extreme heat wears batteries out faster. Have yours tested once it's about two years old, ideally before summer, and then every year after that.",
    topic: "Arizona driving",
    image: "/images/real-engine-repair.webp",
    imageAlt: "Gloved hands working on an engine during a repair",
    published: "2026-12-26",
    modified: "2026-12-26",
    relatedServices: ["battery-starter-alternator", "electrical-repair", "general-automotive-repair"],
    body: (
      <>
        <h2>Why batteries die sooner here</h2>
        <p>
          Many people think cold weather kills batteries. Cold makes a weak battery show itself, but heat does much of the
          damage. High temperatures under the hood speed up the wear inside the battery, so it holds less charge over
          time.
        </p>
        <p>
          In a 2026 report on summer car trouble,{" "}
          <a
            href="https://fox10phoenix.com/news/arizona-summer-how-high-temperatures-can-damage-your-car"
            target="_blank"
            rel="noopener noreferrer"
          >
            FOX 10 Phoenix
          </a>{" "}
          quoted a source who put battery life in Arizona at about two years. AAA Arizona has given{" "}
          <a
            href="https://www.fox10phoenix.com/news/cars-in-the-valley-facing-summer-woes-as-heat-worsens"
            target="_blank"
            rel="noopener noreferrer"
          >
            similar advice
          </a>
          : get the battery tested at around the two-year mark. Some last longer. Your battery type, driving habits and
          where you park all matter.
        </p>

        <h2>Signs your battery is getting weak</h2>
        <ul>
          <li>The engine cranks slowly, especially first thing in the morning</li>
          <li>You hear rapid clicking when you try to start it</li>
          <li>The headlights dim at idle and brighten when you rev the engine</li>
          <li>The battery warning light comes on</li>
          <li>You&apos;ve needed a jump-start more than once</li>
          <li>The case looks swollen, cracked or wet</li>
        </ul>
        <p>
          A battery can also fail without much warning. That&apos;s why testing it before summer is worth the few minutes
          it takes.
        </p>

        <h2>How to help it last longer</h2>
        <ol>
          <li>Park in a garage or in the shade when you can.</li>
          <li>Keep the terminals clean and the battery held down firmly.</li>
          <li>Avoid lots of very short trips, which don&apos;t give the battery time to recharge.</li>
          <li>Turn off lights and accessories before you switch off the engine.</li>
          <li>If the vehicle sits for weeks, ask about a battery maintainer.</li>
        </ol>

        <h2>When it isn&apos;t the battery</h2>
        <p>
          If a new battery keeps going flat, something else is wrong. The alternator may not be charging it, or something
          may be drawing power while the vehicle is parked. Replacing the battery again won&apos;t fix either one. See{" "}
          <Link href="/blog/battery-starter-or-alternator">how to tell the battery, starter and alternator apart</Link>.
        </p>
        <p>
          A full <Link href="/services/battery-starter-alternator">starting and charging test</Link> checks the battery, alternator,
          starter and connections together, so you replace the right part the first time.
        </p>

        <h2>How to check the age of your battery</h2>
        <p>
          Look for a date sticker or a code stamped on the case. If you can&apos;t find one, check your service records. If
          you don&apos;t know its age and you&apos;ve owned the car for more than two years, have it tested.
        </p>
      </>
    )
  },
  {
    slug: "arizona-emissions-test-check-engine-light",
    seoTitle: "Check-Engine Light & AZ Emissions Test",
    title: "Will a Check-Engine Light Fail an Arizona Emissions Test?",
    description:
      "1996 and newer cars can't pass an Arizona emissions test with the check-engine light on. See who needs a test, why clearing the code backfires and what to do.",
    answer:
      "Yes. Arizona's emissions program says 1996 and newer vehicles can't pass with the check-engine light on. Clearing the code just before the test often doesn't help, because the car can be rejected until its self-checks finish. Find and fix the cause first, then drive normally before you test.",
    topic: "Diagnostics",
    image: "/images/owner-engine-work.webp",
    imageAlt: "Joshua Corona, owner of The Timely Toolbox, working on an engine",
    published: "2027-01-01",
    modified: "2027-01-01",
    relatedServices: ["automotive-diagnostics", "engine-repair", "electrical-repair"],
    body: (
      <>
        <h2>Who needs an emissions test in Arizona?</h2>
        <p>
          The <a href="https://www.myazcar.com/faqs">state emissions program</a> covers the greater Phoenix and Tucson
          areas. It also applies to people who regularly commute into those areas for work or school.
        </p>
        <table>
          <thead>
            <tr>
              <th scope="col">Vehicle</th>
              <th scope="col">What the state says</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Model year 1966 and older</td>
              <td>Not on the list of vehicles that need a test</td>
            </tr>
            <tr>
              <td>1967 and newer, more than 5 years old</td>
              <td>Test required, including diesel, flex-fuel and hybrid vehicles</td>
            </tr>
            <tr>
              <td>Newer vehicles</td>
              <td>Exempt for the first 5 years of registration</td>
            </tr>
            <tr>
              <td>1981 and newer light-duty, not diesel</td>
              <td>Usually every 2 years</td>
            </tr>
            <tr>
              <td>1980 and older, and most vehicles in Tucson</td>
              <td>Every year</td>
            </tr>
          </tbody>
        </table>
        <p>
          Your registration renewal notice tells you if a test is due. Chandler is part of the Phoenix area and has{" "}
          <a href="https://www.myazcar.com/locations-phoenix">state test stations</a>. If you live near the edge of the
          area, such as in Maricopa or Casa Grande, use the state&apos;s{" "}
          <a href="https://www.myazcar.com/exemptions">zip code look-up</a> to check.
        </p>

        <h2>Why the light means you can&apos;t pass</h2>
        <p>
          On most cars from 1996 on, the inspector plugs into the car&apos;s computer. The same computer turns on the
          check-engine light when a reading is out of range. The{" "}
          <a href="https://www.myazcar.com/obd-check-engine-light">official guidance</a> is clear: these vehicles cannot
          pass while the light is on, even if the car drives normally.
        </p>

        <h2>Why clearing the code can backfire</h2>
        <p>
          Your car runs self-checks called readiness monitors. Clearing codes or disconnecting the battery resets them,
          and they need time and the right driving conditions to finish. Arizona will turn a car away if too many are not
          ready:
        </p>
        <ul>
          <li>
            <strong>1996 to 2000 models:</strong> more than two monitors not ready
          </li>
          <li>
            <strong>2001 and newer:</strong> more than one monitor not ready
          </li>
        </ul>
        <p>If the fault is still there, the light usually comes back anyway.</p>

        <h2>What to do before your test</h2>
        <ol>
          <li>Check the date on your renewal notice and leave time for a repair.</li>
          <li>Tighten the gas cap. A loose one can turn the light on.</li>
          <li>
            If the light stays on, get a <Link href="/services/automotive-diagnostics">real diagnosis</Link>, not only a
            code scan. <Link href="/blog/check-engine-light-diagnosis">See the difference</Link>.
          </li>
          <li>Fix the cause before you clear anything.</li>
          <li>After the repair, drive normally for several days on both city streets and the highway.</li>
          <li>Ask for the readiness monitors to be checked before you go.</li>
        </ol>
        <p>
          If the light is flashing, don&apos;t drive to the test. It usually means a misfire that can damage the catalytic
          converter.
        </p>

        <h2>Already failed?</h2>
        <p>
          Keep the report the station gives you and share it with your mechanic. It shows what the test found. The state
          also has a <a href="https://azdeq.gov/vvrp-faqs">repair program</a> that may help some owners with the cost.
          Check with them before you pay for work, because it has its own rules about where repairs are done.
        </p>

        <h2>How we can help</h2>
        <p>
          We come to your home or workplace in Maricopa, Casa Grande and{" "}
          <Link href="/service-areas/chandler-az">Chandler</Link> to find out why the light is on. Diagnostics start at $
          {diagnosticsFrom} and include a general inspection, and you get an estimate before any repair. We don&apos;t
          perform the state emissions test, and no mechanic can promise a pass.
        </p>
        <p>Rules can change. We checked the state&apos;s pages on January 1, 2027.</p>
      </>
    )
  },
  {
    slug: "check-engine-light-diagnosis",
    seoTitle: "Check-Engine Light: Scan or Diagnosis?",
    title: "Check-Engine Light On? Code Scan vs. Full Diagnosis",
    description:
      "A free code scan and a real check-engine light diagnosis aren't the same. Learn what a code tells you, when to stop driving and what a diagnosis includes.",
    answer:
      "If the light is flashing, stop driving as soon as it's safe. If it's steady and the car drives normally, have it checked soon. A code scan shows which system reported a fault. A diagnosis tests that system to find the part or wiring that failed.",
    topic: "Diagnostics",
    image: "/images/real-diagnostics.webp",
    imageAlt: "Inspection scope screen used to diagnose an engine",
    published: "2026-12-26",
    modified: "2026-12-26",
    relatedServices: ["automotive-diagnostics", "engine-repair", "electrical-repair"],
    body: (
      <>
        <h2>Flashing or steady?</h2>
        <ul>
          <li>
            <strong>Flashing:</strong> usually a misfire that can overheat and damage the catalytic converter. Ease off,
            pull over when it&apos;s safe and don&apos;t keep driving.
          </li>
          <li>
            <strong>Steady:</strong> less urgent, but it still needs attention. Book a check soon, even if the car feels
            fine.
          </li>
          <li>
            <strong>Steady, with other symptoms:</strong> if the engine is overheating, losing power, making new noises or
            showing low oil pressure, stop and get help.
          </li>
        </ul>

        <h2>What a code scan can tell you</h2>
        <p>
          Your car stores a trouble code when a reading falls outside its normal range. A scanner reads that code in a few
          minutes. It&apos;s a useful first step, but the code describes what the car noticed. It doesn&apos;t always name
          the part that failed.
        </p>
        <p>
          Take a &quot;system too lean&quot; code. It could come from a vacuum leak, a dirty airflow sensor, weak fuel
          pressure or an exhaust leak. Replacing the first part that comes up in an online search might fix it, or it
          might not.
        </p>

        <h2>What a diagnosis adds</h2>
        <ol>
          <li>Reading all stored codes and the data saved when the fault happened</li>
          <li>Watching live data while the engine runs</li>
          <li>Testing the suspected parts, wiring and connections by hand</li>
          <li>Confirming the cause before recommending a repair</li>
          <li>Explaining the result and giving you an estimate</li>
        </ol>
        <p>
          Our <Link href="/services/automotive-diagnostics">mobile diagnostics</Link> start at ${diagnosticsFrom} and
          include a general inspection of your vehicle.
        </p>

        <h2>Check the gas cap first</h2>
        <p>
          A loose or worn gas cap can turn the light on. Tighten it until it clicks. If that was the cause, the light may
          go off after several days of normal driving. If it stays on, have it checked.
        </p>

        <h2>Don&apos;t clear the code before your appointment</h2>
        <p>
          Clearing codes or disconnecting the battery can erase the data that helps find the fault. It also resets the
          car&apos;s self-checks, which can cause trouble if you have an{" "}
          <Link href="/blog/arizona-emissions-test-check-engine-light">Arizona emissions test</Link> coming up.
        </p>

        <h2>What to write down</h2>
        <p>
          Note when the light came on, your speed, whether the engine was hot or cold, and anything that felt different.
          Mention any recent repairs or a recent fill-up. Those details can shorten the search.
        </p>
      </>
    )
  },
  {
    slug: "how-to-find-a-good-mechanic-maricopa-az",
    seoTitle: "How to Find a Good Mechanic in Maricopa",
    title: "How to Find a Good, Honest Mechanic in Maricopa, AZ",
    description:
      "Looking for a good mechanic in Maricopa, AZ? Use this checklist: certifications to look for, questions to ask, and red flags to avoid before you pay.",
    answer:
      "Look for ASE certification, recent local reviews, clear prices and an estimate before any work starts. A good mechanic explains what they found in plain language, shows you the problem when possible, and tells you what can wait.",
    topic: "Choosing a mechanic",
    image: "/images/awards-and-certifications.webp",
    imageAlt: "Awards and technical training certificates belonging to The Timely Toolbox",
    published: "2026-12-26",
    modified: "2026-12-26",
    relatedServices: ["automotive-diagnostics", "general-automotive-repair", "brake-services"],
    body: (
      <>
        <p>
          We&apos;re a mechanic in Maricopa ourselves, so we have an interest here. This checklist works for judging
          anyone, including us.
        </p>

        <h2>What to look for</h2>
        <ul>
          <li>
            <strong>Certification.</strong> ASE certification means a technician has passed industry tests and has work
            experience. Ask which areas they&apos;re certified in.
          </li>
          <li>
            <strong>Recent local reviews.</strong> Read the detailed ones. Look for how the business handled a problem, not
            only the star rating.
          </li>
          <li>
            <strong>Clear prices.</strong> You should be able to learn the labor rate and diagnostic fee before you book.
          </li>
          <li>
            <strong>Experience with your vehicle.</strong> Ask how often they work on your make, especially for electrical
            or hybrid problems.
          </li>
          <li>
            <strong>Easy communication.</strong> Notice how they answer your first call or text. It usually shows how the
            repair will go.
          </li>
        </ul>

        <h2>Questions to ask</h2>
        <ol>
          <li>How will you find out what&apos;s wrong before replacing parts?</li>
          <li>Will I get an estimate before you start?</li>
          <li>Will you contact me before doing any extra work?</li>
          <li>Can you show me the worn or broken part?</li>
          <li>Do you stand behind your repairs, and how?</li>
        </ol>

        <h2>Red flags</h2>
        <ul>
          <li>Pressure to decide right now when it isn&apos;t a safety issue</li>
          <li>A long list of repairs with no explanation of what&apos;s urgent</li>
          <li>Naming a part to replace without testing anything</li>
          <li>No estimate, or an answer that keeps changing</li>
          <li>Refusing to show you the problem or the old part</li>
        </ul>

        <h2>Shop or mobile mechanic?</h2>
        <p>
          Both can be good choices. A shop suits work that needs a lift or special equipment. A mobile mechanic suits
          diagnostics, maintenance and many common repairs, especially when the car can&apos;t be driven or your week is
          full. With a mobile mechanic, you can usually talk directly to the person doing the work.
        </p>

        <h2>How we measure up</h2>
        <p>
          The Timely Toolbox is run by <Link href="/about">Joshua Corona</Link>, who is ASE certified with 25+ technical
          certifications, including Ford and Lincoln training. The Maricopa community voted us a Top 3 automotive repair
          business in the Crème de la Copa awards in {business.awards.years.replace("&", "and")}. Diagnostics start at $
          {diagnosticsFrom}, labor is ${laborRatePerHour} per hour, and you get an estimate before any repair begins.
        </p>
        <p>
          The best time to find a mechanic is before you need one. Start with something small, such as an inspection or a{" "}
          <Link href="/services/general-automotive-repair">maintenance check</Link>, and see how they treat you.
        </p>
      </>
    )
  }
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC"
  });
}
