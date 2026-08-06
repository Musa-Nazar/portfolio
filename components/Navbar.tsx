"use client";
import Link from "next/link";
import ScreenScale from "./ScreenScale";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const Navbar: React.FC = () => {
  // MOBILE NAV STATE
  const [toggleMenu, setToggleMenu] = useState(false);
  const handleToggle = () => {
    setToggleMenu((prev: boolean) => !prev);
  };

  // SCROLL STYLE
  const [isPageScrolled, setIsPageScrolled] = useState<boolean>(false);
  useEffect(() => {
    const handleNavbarState = (): void => {
      if (scrollY !== 0) {
        setIsPageScrolled(true);
      } else {
        setIsPageScrolled(false);
      }
      console.log(isPageScrolled);
    };
    window.addEventListener("scroll", handleNavbarState);
    return () => window.removeEventListener("scroll", handleNavbarState);
  }, [isPageScrolled]);

  // XML
  const xml: React.ReactNode = (
    <header
      className={`py-[2.8rem] bg-(--bg-color) sticky top-0 z-1 max-lg:py-2 ${isPageScrolled ? "border-b border-[rgba(255,255,255,.05)]" : ""}`}
    >
      <ScreenScale type="nav" className="flex items-center justify-between">
        <h1 className="text-white font-bold font-['DM_Sans'] leading-[4.7rem] text-[3.6rem] max-lg:text-[2rem]">
          Musa Nazar
        </h1>
        <ul className="flex gap-16 max-lg:hidden">
          <li>
            <Link
              href="/#about"
              className="font-['DM_Sans'] text-[1.8rem] leading-[2.3rem] text-white hover:tracking-wide transition-[tracking] duration-300 ease-linear"
            >
              About Me
            </Link>
          </li>
          <li>
            <Link
              href="/#skills"
              className="font-['DM_Sans'] text-[1.8rem] leading-[2.3rem] text-white hover:tracking-wide transition-[tracking] duration-300 ease-linear"
            >
              Skills
            </Link>
          </li>
          <li>
            <Link
              href="/#contact"
              className="font-['DM_Sans'] text-[1.8rem] leading-[2.3rem] text-white hover:tracking-wide transition-[tracking] duration-300 ease-linear"
            >
              Contact Me
            </Link>
          </li>
        </ul>
        {/* MOBILE NAV */}
        <button
          className="hidden max-lg:flex box-border cursor-pointer"
          onClick={handleToggle}
        >
          <div
            className={`w-[1.6rem] h-[0.2rem] bg-white relative rounded-full before:content-[''] before:absolute before:top-[-0.6rem] before:left-0 before:w-full before:h-full before:bg-white before:rounded-full after:content-[''] after:absolute after:top-[0.6rem] after:left-0 after:w-full after:h-full after:bg-white after:rounded-full transition-[translate] duration-200 ease-linear before:transition-[translate] before:duration-200 before:ease-linear after:transition-[translate,rotate] after:duration-200 after:ease-linear ${toggleMenu ? "before:translate-y-[0.6rem] after:translate-y-[-0.6rem] rotate-45 after:-rotate-90" : ""}`}
          ></div>
        </button>

        {/* MOBILE LINKS */}
        <AnimatePresence mode="popLayout">
          {toggleMenu && (
            <motion.ul
              className={`hidden gap-[3.2rem] items-center max-lg:flex max-lg:absolute max-lg:top-full max-lg:left-0 max-lg:flex-col max-lg:w-full max-lg:bg-[rgb(10,10,12)] max-lg:items-start max-lg:pb-8 max-lg:border-t max-lg:border-b max-lg:border-gray-800 max-lg:gap-0 ${toggleMenu ? "stop-scrolling" : ""}`}
              initial={{ translateY: "-120%" }}
              animate={{ translateY: "0" }}
              exit={{ translateY: "-120%", opacity: 0 }}
            >
              <li className="max-lg:w-[93%] max-lg:mx-auto max-lg:border-b max-lg:border-gray-500/20 max-lg:py-8">
                <Link
                  href="/#about"
                  className="font-['DM_Sans'] text-[#d1d5d6] transition-all duration-75 hover:text-white hover:tracking-[0.1rem] max-lg:text-[1.6rem]"
                  onClick={handleToggle}
                >
                  About
                </Link>
              </li>
              <li className="max-lg:w-[93%] max-lg:mx-auto max-lg:border-b max-lg:border-gray-500/20 max-lg:py-8">
                <Link
                  href="/#skill"
                  className="font-['DM_Sans'] text-[#d1d5d6] transition-all duration-75 hover:text-white hover:tracking-[0.1rem] max-lg:text-[1.6rem]"
                  onClick={handleToggle}
                >
                  Skill
                </Link>
              </li>
              <li className="max-lg:w-[93%] max-lg:mx-auto max-lg:py-8">
                <Link
                  href="/#contact"
                  className="font-['DM_Sans'] text-[#d1d5d6] transition-all duration-75 hover:text-white hover:tracking-[0.1rem] max-lg:text-[1.6rem]"
                  onClick={handleToggle}
                >
                  Contact
                </Link>
              </li>
            </motion.ul>
          )}
        </AnimatePresence>
      </ScreenScale>
    </header>
  );
  return xml;
};

export default Navbar;
