import AppointmentCTA from "@/components/AppointmentCTA";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import MeetDoctor from "@/components/MeetDoctor";
import Specialties from "@/components/Specialities";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <div className="">
      <Hero />
      <Specialties />
      <MeetDoctor />
      <Testimonials />
      <AppointmentCTA />
      <Footer/>
    </div>
  );
}
