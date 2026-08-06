"use client";
import Link from "next/link";
import ScreenScale from "./ScreenScale";
import Image from "next/image";
import { motion } from "framer-motion";

const Hero: React.FC = () => {
  const xml: React.ReactNode = (
    <section className="bg-(--bg-color) mt-[-10.3rem] pb-[4.7rem] max-lg:pb-8">
      <ScreenScale
        className="pt-[11.2rem] flex justify-between items-center max-xl:flex-col max-lg:items-center max-lg:gap-4"
        type="div"
      >
        <motion.div
          className="text-white pl-[4.8rem] whitespace-nowrap open overflow-hidden max-lg:pl-0 max-lg:text-center"
          initial={{ maxWidth: 0 }}
          animate={{ maxWidth: 334 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="font-['Dm_Sans'] font-bold text-[4.8rem] leading-[6.2rem] mb-[0.9rem] max-lg:text-[3rem]">
            Hi, I am
            <br />
            Musa Nazar
          </h1>
          <h4 className="text-[1.8rem] leading-[2.3rem] font-medium text-[#828282] font-['DM_Sans'] mb-14 max-lg:text-[1.6rem]">
            Web developer
          </h4>
          <div className="flex gap-4 max-lg:justify-center">
            <a
              href="https://github.com/Musa-Nazar"
              className="text-[1.4rem] leading-[1.8rem] py-[1.2rem] px-[2.7rem] font-['DM_Sans'] bg-[#27AE60] hover:opacity-90 active:scale-90 transition-[scale] duration-150 ease-linear"
            >
              View Github
            </a>
            <Link
              href="/#about"
              className="text-[1.4rem] leading-[1.8rem] py-[1.2rem] px-[3.4rem] font-['DM_Sans'] border border-[#F2F2F2] hover:bg-white hover:text-(--bg-color) active:scale-90 transition-[scale] duration-150 ease-linear"
            >
              Learn More
            </Link>
          </div>
        </motion.div>
        {/* IMAGE */}
        <div className="w-[50.78%] aspect-square perspective-[300rem]">
          <motion.div
            className="flex justify-center items-center border border-[#202020] bg-[rgba(30,29,29,.2)] rounded-[50%] w-full h-full flip-on-enter"
            initial={{ rotateY: "90deg" }}
            animate={{ rotateY: "0deg" }}
            transition={{ duration: 0.5 }}
          >
            <a href="https://github.com/Musa-Nazar" className="w-[90%]">
              <Image
                src="https://avatars.githubusercontent.com/u/158774828?v=4"
                alt=""
                width="0"
                height="0"
                sizes="100vw"
                className="w-full aspect-square rounded-[50%] hover:grayscale-50 transition-[filter] duration-200 ease-in"
              />
            </a>
          </motion.div>
        </div>
      </ScreenScale>
    </section>
  );
  return xml;
};

export default Hero;
