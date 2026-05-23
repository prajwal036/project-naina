import Navbar from "../components/lac-maison/Navbar";
import Hero from "../components/lac-maison/Hero";
import Intro from "../components/lac-maison/Intro";
import Cottages from "../components/lac-maison/Cottages";
import Restaurant from "../components/lac-maison/Restaurant";
import Testimonial from "../components/lac-maison/Testimonial";
import Footer from "../components/lac-maison/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F9F6F1]">
      <Navbar />
      <Hero />
      <Intro />
      <Cottages />
      <Restaurant />
      <Testimonial />
      <Footer />
    </main>
  );
}
