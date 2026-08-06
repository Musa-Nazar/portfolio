"use client";
import { useInView } from "framer-motion";
import { EmailSvg, InstaSvg, PhoneSvg, UserSvg } from "./AbourSvgs";
import AboutCard from "./AboutCard";
import ScreenScale from "./ScreenScale";
import { useRef } from "react";

const About: React.FC = () => {
  // MOTION SETUP
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { amount: 0.5, once: true });

  // XML
  const xml: React.ReactNode = (
    <section
      className="bg-(--bg-color) pb-48 max-lg:pb-16"
      ref={ref}
      id="about"
    >
      <ScreenScale
        type="div"
        className={`${isInView ? "opacity-100 scale-100" : "opacity-0 scale-0"} transition-[opacity,scale] ease-linear duration-300`}
      >
        <h1 className="mb-[3.8rem] font-bold font-['DM_Sans'] text-[4.8rem] leading-[6.2rem] text-center text-white max-lg:text-[3rem] max-lg:leading-[1.1] max-lg:mb-8">
          About
        </h1>
        <p className="mb-[3.8rem] font-['DM_Sans'] text-[1.8rem] leading-[2.3rem] text-center text-white max-w-298 mx-auto max-lg:text-[1.6rem] max-lg:leading-[1.1]">
          I am Musa Nazar, a 20 year old Cybersecurity graduate from Bayero
          University Kano (BUK) with a passion for building secure, scalable,
          and modern digital experiences. Bridging the gap between software
          development and systems security, I specialize in crafting robust web
          applications using cutting-edge technologies like React.js, Next.js,
          Express.js, Mongo DB and Tailwind CSS.
        </p>
        <div className="flex px-[12.4rem] justify-between gap-4 max-lg:flex-wrap max-lg:px-0 max-lg:gap-x-0">
          <AboutCard title="Full Name" body="Musa Nazar" img={<UserSvg />} />
          <AboutCard
            title="Email"
            body="musa120509@gmail.com"
            img={<EmailSvg />}
          />
          <AboutCard
            title="Instagram"
            body="nazar_musa01"
            img={<InstaSvg />}
            link="https://instagram.com/nazar_musa01"
          />
          <AboutCard
            title="Phone Number"
            body="+234 8107475155"
            img={<PhoneSvg />}
          />
        </div>
      </ScreenScale>
    </section>
  );
  return xml;
};

export default About;
