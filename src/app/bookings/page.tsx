import type { Metadata } from "next";
import Image from "next/image";
import { BookingForm } from "@/components/BookingForm";
import { Swell } from "@/components/Swell";

export const metadata: Metadata = {
  title: "Booking",
  description: "Book Lumi Tunes, saxophonist, for concerts, weddings, corporate events, parties and recording sessions.",
  alternates: { canonical: "/bookings" },
};

export default function Bookings() {
  return (
    <section className="page-x bg-brown pt-24 pb-12 lg:pt-28 lg:pb-16">
      <h1 className="type-title"><Swell text="Booking" /></h1>
      <div className="mt-8 grid gap-3 lg:grid-cols-12">
        <div className="relative hidden overflow-hidden rounded-3xl lg:col-span-5 lg:block">
          <Image src="/photos/afrorave-crowd.jpg" alt="Black and white photograph of Pelumi with a saxophone in the middle of a dancing crowd" fill preload sizes="75vw" className="object-cover object-[33%_50%]" />
        </div>
        <div className="relative rounded-2xl bg-cream p-5 sm:rounded-3xl sm:p-8 lg:col-span-7 lg:p-10">
          <BookingForm />
        </div>
      </div>
    </section>
  );
}
