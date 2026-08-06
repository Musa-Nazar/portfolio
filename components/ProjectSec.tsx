"use client";
import { useRef } from "react";
import ProjectSecCard from "./ProjectSecCard";
import ScreenScale from "./ScreenScale";
import { useInView, motion } from "framer-motion";

const ProjectSec: React.FC = () => {
  // MOTION SETUP
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  // XML
  const xml: React.ReactNode = (
    <section
      className="bg-(--bg-color) pb-40 overflow-hidden max-lg:pb-16"
      ref={ref}
    >
      <ScreenScale type="div">
        <h1
          className={`mb-[3.8rem] font-bold font-['DM_Sans'] text-[4.8rem] leading-[6.2rem] text-center text-white transition-[scale,opacity] duration-300 max-lg:text-[3rem] max-lg:leading-[1.1] ${isInView ? "opacity-100 scale-100" : "opacity-0 scale-0"}`}
        >
          My Projects
        </h1>
        <motion.div
          className="flex gap-6 max-lg:flex-col"
          initial={{ translateX: "150%" }}
          animate={{ translateX: isInView ? "0%" : "150%" }}
          transition={{ duration: 0.5, type: "spring" }}
        >
          <ProjectSecCard
            img="/farm-track_1.png"
            name="Farm-Track"
            link="https://farm-track-alpha.vercel.app"
            tech="React + Express Js"
          />
          <ProjectSecCard
            img="/shop-co.png"
            name="Shop Co"
            link="https://shopco-woad.vercel.app"
            tech="Next Js"
          />
          <ProjectSecCard
            img="/niec.png"
            name="Niec Limited"
            link="https://niec-limited.vercel.app"
            tech="Next JS( + Ts)"
          />
        </motion.div>
      </ScreenScale>
    </section>
  );
  return xml;
};

export default ProjectSec;
