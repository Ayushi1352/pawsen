import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { PawsenTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { BookingForm } from "@/components/sections/BookingForm";
import { Faq } from "@/components/sections/Faq";

const data = rawData as PawsenTemplateData;
export const metadata: Metadata = data.common.breadcrumbs.bookAppointment.seo;

export default function BookAppointmentPage() {
  const s = data.categories.PetAnimalCare.sections;
  return (
    <main className="flex-1">
      <Breadcrumb data={data.common.breadcrumbs.bookAppointment} globalUI={data.common.globalUI} />
      <BookingForm data={s.Booking.variants.PawsenBooking1} tone="main" />
      <Faq data={s.Faq.variants.PawsenFaq1} tone="tint" limit={4} />
    </main>
  );
}
