import React from "react";
import {
  FaArrowRight,
  FaChevronRight,
  FaStar,
  FaHeart,
  FaFeatherAlt,
  FaQuoteLeft,
  FaLeaf,
} from "react-icons/fa";

import authorImage from "../assets/md.webp";

const Hero = () => {
  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section
        id="home"
        className="min-h-screen flex items-center pt-24 relative overflow-hidden bg-[#1B140F]"
      >

        {/* BACKGROUND */}
        <div className="absolute inset-0">

          {/* MAIN GRADIENT */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#1B140F] via-[#2A1E17] to-[#120D09]"></div>

          {/* GOLD TEXTURE */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D89B1D_1px,transparent_1px)] [background-size:20px_20px]"></div>

          {/* GLOWS */}
          <div className="absolute top-20 left-20 w-72 h-72 bg-[#8B1E1E]/20 rounded-full blur-3xl"></div>

          <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#355E3B]/20 rounded-full blur-3xl"></div>

        </div>

        <div className="container-custom mx-auto relative z-10 px-6">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* LEFT CONTENT */}
            <div className="text-center lg:text-left">



              {/* TITLE */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] uppercase">

                <span className="text-[#F7F3EA]">
                  Marie
                </span>

                <br />

                <span className="text-[#D89B1D]">
                  Daramy
                </span>

              </h1>

              {/* SUBTITLE */}
              <div className="mt-5 flex items-center gap-3 justify-center lg:justify-start">

                <div className="w-14 h-[2px] bg-[#B83333]"></div>

                <span className="text-[#E9DFC8]/80 uppercase tracking-[0.25em] text-sm">
                  The Bleeding Palm Tree
                </span>

              </div>

              {/* DESCRIPTION */}
              <p className="text-[#E9DFC8]/80 text-lg leading-relaxed mt-8 max-w-2xl mx-auto lg:mx-0">
                Marie Daramy is a Sierra Leonean native who migrated
                to the United States in 1971 with dreams of a better life,
                only to face a deeply abusive marriage that forced her
                to flee for survival within six months.
                <br /><br />
                A resilient survivor and mother of three, she later earned
                a degree in Theatre from Morgan State University in 2001.
                Through her memoir,
                <span className="text-[#F3C14B] font-semibold">
                  {" "}The Bleeding Palm Tree
                </span>,
                she encourages victims of domestic violence to leave,
                reclaim their strength, and never stay under the false
                hope that abuse will change.
              </p>

              {/* BUTTONS */}
              <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start mt-10">

                <a
                  href="#featured-works"
                  className="
                    group
                    px-8 py-4 rounded-full
                    bg-gradient-to-r from-[#8B1E1E] to-[#B83333]
                    text-white font-bold uppercase tracking-[0.15em]
                    flex items-center justify-center gap-3
                    hover:scale-105 transition-all duration-300
                    shadow-2xl
                  "
                >
                  Explore the Book

                  <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
                </a>

                <a
                  href="#about"
                  className="
                    px-8 py-4 rounded-full
                    border border-[#D89B1D]/40
                    text-[#F3C14B]
                    bg-[#2A1E17]/50
                    backdrop-blur-sm
                    font-bold uppercase tracking-[0.15em]
                    flex items-center justify-center gap-3
                    hover:bg-[#D89B1D]/10
                    hover:scale-105
                    transition-all duration-300
                  "
                >
                  Learn More

                  <FaChevronRight />
                </a>

              </div>

              {/* QUOTE */}
              <div className="mt-12 bg-[#2A1E17]/80 backdrop-blur-md border border-[#D89B1D]/20 rounded-[28px] p-6 shadow-2xl relative overflow-hidden">

                <div className="absolute top-0 right-0 w-32 h-32 bg-[#D89B1D]/10 rounded-full blur-3xl"></div>

                <FaQuoteLeft className="text-[#D89B1D] text-2xl mb-4" />

                <p className="text-[#F7F3EA] italic leading-relaxed">
                  “Love yourself first. Don’t ever look back.
                  Keep moving until you have satisfied the desires
                  of your heart.”
                </p>

                <div className="mt-5 flex items-center gap-2 text-[#F3C14B] text-sm uppercase tracking-[0.2em]">

                  <FaHeart className="text-[#B83333]" />

                  <span>Marie Daramy</span>

                </div>

              </div>

            </div>

            {/* RIGHT IMAGE */}
            <div className="relative flex justify-center pb-20 scale-110 lg:scale-125 origin-center">

              {/* GLOW */}
              <div className="absolute inset-0 bg-[#8B1E1E]/20 blur-3xl rounded-full"></div>

              {/* FRAME */}
              <div className="relative bg-[#2A1E17]/90 backdrop-blur-md border border-[#D89B1D]/20 rounded-[36px] p-6 shadow-[0_20px_80px_rgba(0,0,0,0.5)] max-w-[650px]">
                {/* IMAGE */}
                <div className="relative overflow-hidden rounded-[28px]">

                  <img
                    src={authorImage}
                    alt="Marie Daramy"
                    className="
                      w-full
                      h-auto
                      object-cover
                      rounded-[28px]
                      hover:scale-105
                      transition-transform
                      duration-700
                    "
                    style={{ maxHeight: "920px" }}
                  />

                  {/* OVERLAY */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1B140F]/50 via-transparent to-transparent"></div>

                </div>

                {/* BOTTOM BADGE */}
                <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#D89B1D] to-[#F3C14B] text-[#1B140F] px-6 py-3 rounded-full shadow-2xl border border-[#F7F3EA]/20">

                <div className="flex items-center justify-center gap-2 text-sm font-black uppercase tracking-[0.15em] w-full text-center">

                  <FaFeatherAlt />

                  <span>Survivor & Author</span>

                </div>

                </div>

              </div>

            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;