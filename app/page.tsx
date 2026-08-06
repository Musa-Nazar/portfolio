import About from "@/components/About";
import ContactSec from "@/components/ContactSec";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import ProjectSec from "@/components/ProjectSec";
import Skill from "@/components/Skill";

const page = () => {
  const xml: React.ReactNode = (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skill />
      <ProjectSec />
      <ContactSec />
      <Footer />
    </>
  );
  return xml;
};

export default page;
