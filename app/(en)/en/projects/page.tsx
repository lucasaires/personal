import { ProjectsPage } from "@/components/site/Pages";
import { getMetadata } from "@/components/site/content";

export const metadata = getMetadata("en", "projects");

export default function Projects() {
  return <ProjectsPage locale="en" />;
}