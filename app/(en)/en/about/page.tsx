import { AboutPage } from "@/components/site/Pages";
import { getMetadata } from "@/components/site/content";

export const metadata = getMetadata("en", "about");

export default function About() {
  return <AboutPage locale="en" />;
}