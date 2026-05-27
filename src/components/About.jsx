import React from "react";
import {
  FaBookOpen,
  FaFeatherAlt,
  FaBook,
  FaGlobeAfrica,
  FaHeart,
  FaUniversity,
  FaTheaterMasks,
  FaHandsHelping,
} from "react-icons/fa";

import authorImage from "../assets/md.webp";

const About = () => {
  return (
    <section
      className="py-24 bg-[#1B140F] relative overflow-hidden"
      id="about"
    >
      {/* TROPICAL / PAPER TEXTURE */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D89B1D_1px,transparent_1px)] [background-size:18px_18px]"></div>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#355E3B]/20 via-[#1B140F] to-[#1B140F]"></div>

      <div className="container mx-auto px-6 relative z-10">

        {/* HEADER */}
        <div className="text-center mb-16">

          <div className="inline-flex items-center gap-2 px-5 py-2 bg-[#8B1E1E] rounded-full text-sm text-white mb-5 border border-[#B83333] shadow-lg uppercase tracking-wide">
            <FaBookOpen />
            About the Author
          </div>

          <h2 className="text-5xl md:text-6xl font-black text-[#F3C14B] uppercase tracking-wide">
            Marie <span className="text-[#B83333]">Daramy</span>
          </h2>

          <p className="text-[#E9DFC8] mt-4 max-w-3xl mx-auto leading-relaxed">
            A survivor, storyteller, and author whose life journey reflects
            resilience, courage, and the determination to overcome abuse,
            hardship, and fear.
          </p>

          <div className="w-32 h-[3px] bg-gradient-to-r from-transparent via-[#B83333] to-transparent mx-auto mt-6 rounded-full"></div>
        </div>

        {/* MAIN CARD */}
        <div className="max-w-6xl mx-auto bg-[#2A1E17]/90 backdrop-blur-md rounded-[32px] border border-[#D89B1D]/20 shadow-2xl overflow-hidden">

          <div className="grid lg:grid-cols-3">

            {/* LEFT SIDE */}
            <div className="lg:col-span-1 bg-gradient-to-b from-[#355E3B]/20 to-[#1B140F] p-8 border-b lg:border-b-0 lg:border-r border-[#D89B1D]/20">

              {/* AUTHOR IMAGE */}
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <img
                    src={authorImage}
                    alt="Marie Daramy"
                    className="w-52 h-52 object-cover rounded-full border-4 border-[#D89B1D] shadow-2xl"
                  />

                  <div className="absolute inset-0 rounded-full bg-[#8B1E1E]/10"></div>
                </div>
              </div>

              <div className="w-16 h-16 rounded-full bg-[#8B1E1E] flex items-center justify-center text-white shadow-lg mb-6 mx-auto">
                <FaFeatherAlt size={28} />
              </div>

              <h3 className="text-2xl font-bold text-[#F3C14B] mb-4 text-center uppercase tracking-wide">
                Her Journey
              </h3>

              <p className="text-[#E9DFC8]/80 leading-relaxed text-sm text-center">
                From Sierra Leone, West Africa, to the United States,
                Marie Daramy’s life journey is a testimony of survival,
                strength, determination, and hope in the face of abuse
                and adversity.
              </p>

              {/* MINI INFO */}
              <div className="mt-8 space-y-4">

                <div className="flex items-center gap-3 bg-[#1B140F]/60 rounded-xl p-3 border border-[#355E3B]">
                  <FaGlobeAfrica className="text-[#D89B1D]" />
                  <span className="text-[#F7F3EA] text-sm">
                    Sierra Leone, West Africa
                  </span>
                </div>

                <div className="flex items-center gap-3 bg-[#1B140F]/60 rounded-xl p-3 border border-[#355E3B]">
                  <FaUniversity className="text-[#D89B1D]" />
                  <span className="text-[#F7F3EA] text-sm">
                    Morgan State University
                  </span>
                </div>

                <div className="flex items-center gap-3 bg-[#1B140F]/60 rounded-xl p-3 border border-[#355E3B]">
                  <FaTheaterMasks className="text-[#D89B1D]" />
                  <span className="text-[#F7F3EA] text-sm">
                    Theatre & Acting Graduate
                  </span>
                </div>

              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="lg:col-span-2 p-8 space-y-8">

              {/* INTRO */}
              <div>
                <h4 className="text-2xl font-bold text-[#F3C14B] mb-4 uppercase tracking-wide">
                  A Story of Survival & Courage
                </h4>

                <p className="text-[#E9DFC8]/85 leading-relaxed">
                  Ms. Marie Daramy is originally from Sierra Leone,
                  West Africa. She attended the American Wesleyan Mission
                  elementary and high school in Kamabai and graduated from
                  St. Joseph’s Convent in Makeni.
                  <br /><br />
                  In 1971, at the age of twenty, she migrated to the United
                  States with dreams of building a successful future in both
                  marriage and education. However, those dreams were shattered
                  within months as she experienced violence, emotional abuse,
                  mental suffering, and physical harm.
                  <br /><br />
                  Forced to flee for her life multiple times, she eventually
                  escaped and made her way to Lansing, Michigan —
                  surviving a deeply abusive marriage through strength,
                  faith, and determination.
                </p>
              </div>

              {/* EDUCATION */}
              <div>
                <h4 className="text-2xl font-bold text-[#F3C14B] mb-4 uppercase tracking-wide">
                  Education & Growth
                </h4>

                <p className="text-[#E9DFC8]/85 leading-relaxed">
                  Ms. Daramy earned an AA degree in Fashion Merchandising
                  from Lansing Business University. In 1975, she returned
                  to Washington, DC and pursued Theatre and Acting at the
                  University of the District of Columbia.
                  <br /><br />
                  She later paused her education to raise her three children,
                  demonstrating unwavering dedication to family. In 2001,
                  she attended Morgan State University where she completed
                  her degree in Theatre.
                </p>
              </div>

              {/* FEATURE CARDS */}
              <div className="grid sm:grid-cols-2 gap-5">

                <div className="bg-[#1B140F]/70 rounded-2xl p-5 border border-[#355E3B] hover:-translate-y-1 transition-all duration-300">
                  <FaBook className="text-[#D89B1D] mb-3 text-xl" />

                  <p className="text-[#F3C14B] font-bold uppercase">
                    Memoir Writing
                  </p>

                  <p className="text-sm text-[#E9DFC8]/70 mt-2">
                    Sharing painful truths and lived experiences through
                    powerful storytelling.
                  </p>
                </div>

                <div className="bg-[#1B140F]/70 rounded-2xl p-5 border border-[#8B1E1E] hover:-translate-y-1 transition-all duration-300">
                  <FaHeart className="text-[#B83333] mb-3 text-xl" />

                  <p className="text-[#F3C14B] font-bold uppercase">
                    Healing & Hope
                  </p>

                  <p className="text-sm text-[#E9DFC8]/70 mt-2">
                    Encouraging survivors to choose themselves and never
                    remain trapped in abuse.
                  </p>
                </div>

                <div className="bg-[#1B140F]/70 rounded-2xl p-5 border border-[#D89B1D]/30 hover:-translate-y-1 transition-all duration-300">
                  <FaHandsHelping className="text-[#D89B1D] mb-3 text-xl" />

                  <p className="text-[#F3C14B] font-bold uppercase">
                    Advocacy
                  </p>

                  <p className="text-sm text-[#E9DFC8]/70 mt-2">
                    Reaching out to individuals experiencing abusive
                    relationships and offering encouragement.
                  </p>
                </div>

                <div className="bg-[#1B140F]/70 rounded-2xl p-5 border border-[#355E3B] hover:-translate-y-1 transition-all duration-300">
                  <FaFeatherAlt className="text-[#5E8C4A] mb-3 text-xl" />

                  <p className="text-[#F3C14B] font-bold uppercase">
                    Resilience
                  </p>

                  <p className="text-sm text-[#E9DFC8]/70 mt-2">
                    A testimony of perseverance, self-worth, and rebuilding
                    life despite hardship.
                  </p>
                </div>

              </div>

              {/* QUOTE */}
              <div className="bg-gradient-to-r from-[#5C1111] to-[#8B1E1E] border-l-4 border-[#F3C14B] p-6 rounded-2xl shadow-xl">

                <p className="text-[#F7F3EA] italic leading-relaxed text-lg">
                  “Run away with no contact no matter what you are facing,
                  because the answer is ahead of you — not behind you.
                  Don’t ever look back. Keep moving until you have satisfied
                  the desires of your heart and learned to love yourself first.”
                </p>

              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;