import React from "react";
import {
  FaStar,
  FaQuoteLeft,
  FaHeart,
  FaComments,
  FaLeaf,
  FaTint,
} from "react-icons/fa";

import { authorData } from "../data/authorData";
import coverImage from "../assets/book.webp";

const BookDetails = () => {
  const book = authorData.book;

  return (
    <section
      id="books"
      className="py-24 relative overflow-hidden bg-[#1B140F]"
    >
      {/* TROPICAL OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#355E3B]/30 via-[#1B140F]/70 to-[#1B140F]"></div>

      {/* PALM STYLE TEXTURE */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D89B1D_1px,transparent_1px)] [background-size:20px_20px]"></div>

      <div className="container mx-auto px-6 relative z-10">

        {/* HEADER */}
        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.4em] text-[#D89B1D] text-sm mb-3">
            Featured Book
          </p>

          <h2 className="text-5xl md:text-6xl font-black text-[#F3C14B] uppercase tracking-wide">
            {book.fullTitle}
          </h2>

          <p className="text-[#E9DFC8] mt-4 max-w-2xl mx-auto leading-relaxed">
            A powerful story of pain, resilience, survival, and memories
            rooted in the shadows of the tropics.
          </p>

          <div className="w-32 h-[3px] bg-gradient-to-r from-transparent via-[#B83333] to-transparent mx-auto mt-6 rounded-full"></div>
        </div>

        {/* MAIN GRID */}
        <div className="grid lg:grid-cols-2 gap-14 items-start">

          {/* LEFT SIDE */}
          <div className="flex justify-center">
            <div className="bg-[#2A1E17]/90 backdrop-blur-md border border-[#D89B1D]/20 rounded-[30px] shadow-2xl p-6 w-full max-w-md">

              {/* IMAGE */}
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={coverImage}
                  alt="Book Cover"
                  className="w-full h-auto max-h-[520px] object-cover rounded-2xl hover:scale-105 transition-transform duration-700"
                />

                {/* RED GLOW */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#8B1E1E]/30 to-transparent"></div>
              </div>

              {/* INFO */}
              <div className="text-center mt-6">

                <div className="flex justify-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className="text-[#D89B1D]"
                      size={15}
                    />
                  ))}
                </div>

                <h3 className="text-2xl font-bold text-[#F3C14B] uppercase tracking-wide">
                  The Bleeding Palm Tree
                </h3>

                <p className="text-[#E9DFC8]/80 mt-2 text-sm">
                  by Marie Daramy
                </p>

                <div className="mt-5 flex justify-center gap-3 flex-wrap">
                  <span className="px-4 py-1 rounded-full bg-[#355E3B] text-[#F7F3EA] text-xs uppercase tracking-wide">
                    Memoir
                  </span>

                  <span className="px-4 py-1 rounded-full bg-[#8B1E1E] text-white text-xs uppercase tracking-wide">
                    Survival
                  </span>

                  <span className="px-4 py-1 rounded-full bg-[#D89B1D] text-[#1B140F] text-xs uppercase tracking-wide">
                    Resilience
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-6">

            {/* OVERVIEW */}
            <div className="bg-[#F7F3EA] border border-[#D89B1D]/30 rounded-[28px] p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-[#8B1E1E] mb-4 flex items-center gap-3 uppercase tracking-wide">
                <FaComments className="text-[#D89B1D]" />
                Book Overview
              </h3>

              <p className="text-[#3A2A22] leading-relaxed text-[15px]">
                <span className="font-bold text-[#8B1E1E]">
                  The Bleeding Palm Tree
                </span>{" "}
                is a deeply emotional memoir that reflects on pain,
                hardship, memory, and survival through vivid storytelling
                rooted in tropical life and human endurance.
                <br /><br />
                The narrative explores the emotional scars left by trauma,
                while also revealing the quiet strength found in resilience,
                family, and identity.
                <br /><br />
                Through poetic imagery and raw honesty, Marie Daramy paints
                a haunting yet hopeful portrait of survival beneath the
                shadow of the bleeding palm tree.
              </p>
            </div>

            {/* QUOTE */}
            <div className="relative overflow-hidden bg-gradient-to-br from-[#5C1111] to-[#8B1E1E] border border-[#B83333]/30 rounded-[28px] p-8 shadow-2xl">

              <div className="absolute top-0 right-0 w-40 h-40 bg-[#D89B1D]/10 rounded-full blur-3xl"></div>

              <FaQuoteLeft className="text-[#F3C14B] text-2xl mb-4" />

              <p className="text-[#F7F3EA] italic leading-relaxed text-lg">
                “Even the tallest palm trees bleed when wounded by the
                storms they survive.”
              </p>

              <div className="flex items-center gap-2 mt-6 text-sm text-[#F3C14B]">
                <FaHeart />
                <span>Marie Daramy</span>
                <FaHeart />
              </div>
            </div>

            {/* THEMES */}
            <div className="grid sm:grid-cols-2 gap-5">

              <div className="bg-[#2A1E17] border border-[#355E3B] rounded-2xl p-5 hover:-translate-y-1 transition-all duration-300">
                <FaLeaf className="text-[#5E8C4A] mb-3 text-xl" />

                <p className="font-bold text-[#F3C14B] uppercase">
                  Survival
                </p>

                <p className="text-sm text-[#E9DFC8]/80 mt-1">
                  Enduring life’s storms with strength and courage
                </p>
              </div>

              <div className="bg-[#2A1E17] border border-[#8B1E1E] rounded-2xl p-5 hover:-translate-y-1 transition-all duration-300">
                <FaTint className="text-[#B83333] mb-3 text-xl" />

                <p className="font-bold text-[#F3C14B] uppercase">
                  Trauma
                </p>

                <p className="text-sm text-[#E9DFC8]/80 mt-1">
                  The emotional wounds carried through memory
                </p>
              </div>

              <div className="bg-[#2A1E17] border border-[#D89B1D]/30 rounded-2xl p-5 hover:-translate-y-1 transition-all duration-300">
                <FaHeart className="text-[#D89B1D] mb-3 text-xl" />

                <p className="font-bold text-[#F3C14B] uppercase">
                  Resilience
                </p>

                <p className="text-sm text-[#E9DFC8]/80 mt-1">
                  Rising despite pain and hardship
                </p>
              </div>

              <div className="bg-[#2A1E17] border border-[#355E3B] rounded-2xl p-5 hover:-translate-y-1 transition-all duration-300">
                <FaComments className="text-[#5E8C4A] mb-3 text-xl" />

                <p className="font-bold text-[#F3C14B] uppercase">
                  Memory
                </p>

                <p className="text-sm text-[#E9DFC8]/80 mt-1">
                  Reflecting on identity, roots, and lived experiences
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BookDetails;