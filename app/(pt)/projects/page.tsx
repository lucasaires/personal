import { ProjectsPage } from "@/components/site/Pages";
import { getMetadata } from "@/components/site/content";

export const metadata = getMetadata("pt-BR", "projects");

export default function Projects() {
  return <ProjectsPage locale="pt-BR" />;
}