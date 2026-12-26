import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Book a Mobile Mechanic in Maricopa",
  description:
    "Text, call or send a request to book a mobile mechanic in Maricopa, Casa Grande or Chandler, AZ. Open Tuesday to Saturday, 7 AM to 5 PM.",
  path: "/contact"
});

export default function ContactPage() {
  return (
    <main>
      <ContactSection isPage />
    </main>
  );
}
