import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { NotFound as NotFoundSection } from "@/components/sections/NotFound";

export default function NotFound() {
  const templateData: PawsenTemplateData = rawData;
  const sectionData = templateData?.categories?.PetAnimalCare?.sections;
  if (!sectionData) return null;

  return (
    <main className="flex flex-1 flex-col">
      <NotFoundSection data={sectionData.NotFound?.variants?.PawsenNotFound1} />
    </main>
  );
}
