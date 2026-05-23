import { Suspense } from "react";
import BookingPageClient from "../../components/lac-maison/BookingPageClient";
import Navbar from "../../components/lac-maison/Navbar";
import Footer from "../../components/lac-maison/Footer";

export const metadata = {
  title: "Book Your Stay | D Naina's Dreamland",
  description:
    "Reserve your cottage at D Naina's Dreamland. A few details and you're set — we'll confirm by email within an hour.",
};

export default function BookPage() {
  return (
    <main className="min-h-screen bg-[#F2EDE6]">
      <Navbar />
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
        <BookingPageClient />
      </Suspense>
      <Footer />
    </main>
  );
}
