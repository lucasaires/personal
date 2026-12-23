import { ContactPage } from "@/components/site/Pages";
import { getMetadata } from "@/components/site/content";

export const metadata = getMetadata("en", "contact");

export default function Contact() {
  return <ContactPage locale="en" />;
}