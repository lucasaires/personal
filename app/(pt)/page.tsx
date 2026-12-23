import { HomePage } from "@/components/site/Pages";
import { getMetadata } from "@/components/site/content";

export const metadata = getMetadata("pt-BR", "home");

export default function Home() {
  return <HomePage locale="pt-BR" />;
}