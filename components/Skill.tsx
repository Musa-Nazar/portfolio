"use client";
import { useRef } from "react";
import { ExpressSvg, NextSvg, ReactSvg } from "./AbourSvgs";
import ScreenScale from "./ScreenScale";
import SkillCard from "./SkillCard";
import { motion, useInView } from "framer-motion";

const Skill: React.FC = () => {
  // MOTION SETUP
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  // XML
  const xml: React.ReactNode = (
    <section
      className="bg-(--bg-color) pb-[13.3rem] overflow-hidden max-lg:pb-16"
      ref={ref}
      id="skills"
    >
      <ScreenScale type="div">
        <h1
          className={`mb-[10.3rem] font-bold font-['DM_Sans'] text-[4.8rem] leading-[6.2rem] text-center text-white overflow-hidden transition-[scale,opacity] duration-300 max-lg:text-[3rem] max-lg:leading-[1.1] max-lg:mb-8 ${isInView ? "opacity-100 scale-100" : "opacity-0 scale-0"}`}
        >
          My Skills
        </h1>
        <motion.div
          className="flex justify-between gap-24 max-lg:flex-col max-lg:gap-8"
          initial={{ translateX: "-150%" }}
          animate={{ translateX: isInView ? "0%" : "-150%" }}
          transition={{ duration: 0.5, type: "spring" }}
        >
          <SkillCard
            img={<ReactSvg />}
            body={
              <>
                React.
                <br />
                JS + TS
              </>
            }
          />
          <SkillCard
            img={<ExpressSvg />}
            body={
              <>
                Express.
                <br />
                JS
              </>
            }
          />
          <SkillCard
            img={<NextSvg />}
            body={
              <>
                Next.
                <br />
                JS + TS
              </>
            }
          />
        </motion.div>
      </ScreenScale>
    </section>
  );
  return xml;
};

export default Skill;
