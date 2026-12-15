import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { NotFound as NotFoundSection } from "@/components/sections/NotFound";

export default function NotFound() {
  const data = (rawData as PawsenTemplateData).common.notFound;
  return (
    <main className="flex-1">
      <NotFoundSection data={data} />
    </main>
  );
}
