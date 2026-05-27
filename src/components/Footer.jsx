import React from "react";
import {
  FaHeart,
  FaEnvelope,
  FaBook,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaStar,
  FaLeaf,
  FaFeatherAlt,
  FaQuoteLeft,
  FaGlobeAfrica,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#1B140F] border-t border-[#D89B1D]/20"
    >

      {/* BACKGROUND */}
      <div className="absolute inset-0">

        {/* DARK GRADIENT */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#2A1E17] via-[#1B140F] to-[#120D09]"></div>

        {/* TEXTURE */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D89B1D_1px,transparent_1px)] [background-size:20px_20px]"></div>

        {/* GLOW EFFECTS */}
        <div className="absolute top-10 right-10 w-60 h-60 bg-[#8B1E1E]/20 rounded-full blur-3xl"></div>

        <div className="absolute bottom-10 left-10 w-72 h-72 bg-[#355E3B]/20 rounded-full blur-3xl"></div>

      </div>

      {/* TOP LINE */}
      <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#355E3B] via-[#D89B1D] to-[#8B1E1E]"></div>

      {/* FLOATING ELEMENTS */}
      <div className="absolute top-10 left-8 opacity-20 animate-float-slow">
        <FaLeaf size={28} className="text-[#5E8C4A]" />
      </div>

      <div className="absolute bottom-12 right-8 opacity-20 animate-float-delayed">
        <FaFeatherAlt size={25} className="text-[#D89B1D]" />
      </div>

      <div className="container-custom mx-auto relative z-10 py-16 px-6">

        {/* TOP SECTION */}
        <div className="grid lg:grid-cols-3 gap-10 items-start">

          {/* AUTHOR CARD */}
          <div className="bg-[#2A1E17]/90 backdrop-blur-md border border-[#D89B1D]/20 rounded-[30px] p-8 shadow-2xl">

            {/* TITLE */}
            <div className="flex items-center gap-4 mb-6">

              <div className="relative">
                <div className="absolute inset-0 bg-[#D89B1D]/40 rounded-full blur-lg"></div>

                <div className="relative bg-gradient-to-br from-[#8B1E1E] to-[#5C1111] p-4 rounded-full border border-[#D89B1D]">
                  <FaBook className="text-[#F3C14B]" size={24} />
                </div>
              </div>

              <div>
                <h3 className="text-3xl font-black uppercase tracking-wide text-[#F3C14B]">
                  Marie Daramy
                </h3>

                <p className="text-[#E9DFC8]/70 text-sm uppercase tracking-[0.25em] mt-1">
                  Author • Survivor • Storyteller
                </p>
              </div>

            </div>

            {/* DESCRIPTION */}
            <p className="text-[#E9DFC8]/80 leading-relaxed text-sm">
              Marie Daramy’s writing reflects survival, resilience,
              healing, and courage. Through her memoir, she hopes
              to inspire individuals facing abusive relationships
              to seek freedom, strength, and self-worth.
            </p>

            {/* INFO */}
            <div className="mt-6 space-y-4">

              <div className="flex items-center gap-3 bg-[#1B140F]/60 rounded-xl p-3 border border-[#355E3B]/40">
                <FaEnvelope className="text-[#D89B1D]" />

                <span className="text-[#F7F3EA] text-sm break-all">
                  mariedaramy@example.com
                </span>
              </div>

              <div className="flex items-center gap-3 bg-[#1B140F]/60 rounded-xl p-3 border border-[#355E3B]/40">
                <FaBook className="text-[#D89B1D]" />

                <span className="text-[#F7F3EA] text-sm">
                  The Bleeding Palm Tree
                </span>
              </div>

              <div className="flex items-center gap-3 bg-[#1B140F]/60 rounded-xl p-3 border border-[#355E3B]/40">
                <FaGlobeAfrica className="text-[#D89B1D]" />

                <span className="text-[#F7F3EA] text-sm">
                  Sierra Leone • West Africa
                </span>
              </div>

            </div>
          </div>

          {/* CENTER QUOTE */}
          <div className="bg-gradient-to-br from-[#5C1111] to-[#8B1E1E] border border-[#B83333]/30 rounded-[30px] p-8 shadow-2xl relative overflow-hidden">

            <div className="absolute top-0 right-0 w-40 h-40 bg-[#D89B1D]/10 rounded-full blur-3xl"></div>

            <FaQuoteLeft className="text-[#F3C14B] text-3xl mb-5" />

            <p className="text-[#F7F3EA] italic text-lg leading-relaxed">
              “The answer is ahead of you — not behind you.
              Don’t ever look back. Keep moving until you
              have satisfied the desires of your heart and
              learned to love yourself first.”
            </p>

            <div className="mt-6 flex items-center gap-2 text-[#F3C14B]">
              <FaHeart />
              <span className="uppercase tracking-[0.2em] text-sm">
                Marie Daramy
              </span>
            </div>

          </div>

          {/* SOCIALS + CTA */}
          <div className="flex flex-col gap-6">

            {/* SOCIALS */}
            <div className="bg-[#2A1E17]/90 backdrop-blur-md border border-[#D89B1D]/20 rounded-[30px] p-8 shadow-2xl">

              <h4 className="text-[#F3C14B] text-xl font-bold uppercase tracking-wide mb-6">
                Connect
              </h4>

              <div className="flex gap-4 flex-wrap">

                {[
                  FaInstagram,
                  FaFacebookF,
                  FaYoutube,
                  FaEnvelope,
                ].map((Icon, idx) => (
                  <a
                    key={idx}
                    href="#"
                    className="group relative"
                  >

                    <div className="absolute inset-0 bg-[#D89B1D]/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-all duration-300"></div>

                    <div className="relative w-14 h-14 rounded-full border border-[#D89B1D]/30 bg-gradient-to-br from-[#1B140F] to-[#2A1E17] flex items-center justify-center hover:scale-110 transition-all duration-300 shadow-xl">

                      <Icon className="text-[#F3C14B]" size={18} />

                    </div>

                  </a>
                ))}

              </div>

              <div className="mt-8 pt-6 border-t border-[#D89B1D]/10">
                <p className="text-[#E9DFC8]/70 text-sm leading-relaxed">
                  Sharing stories of survival, healing,
                  remembrance, and strength through writing.
                </p>
              </div>

            </div>

            {/* CTA BUTTON */}
            <a
              href="https://buy.stripe.com/7sY5kEdVm6vNfRU8Ey2kw07"
              target="_blank"
              rel="noopener noreferrer"
              className="
                relative overflow-hidden
                bg-gradient-to-r from-[#D89B1D] via-[#F3C14B] to-[#D89B1D]
                text-[#1B140F]
                font-black uppercase tracking-[0.2em]
                text-center
                py-5 px-8
                rounded-full
                shadow-2xl
                hover:scale-[1.03]
                transition-all duration-300
                animate-pulse
              "
            >

              <span className="relative z-10">
                Launch & Go-Live Portal
              </span>

              <div className="absolute inset-0 bg-white/20 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>

            </a>

          </div>

        </div>

        {/* MIDDLE STRIP */}
        <div className="my-10 bg-[#2A1E17]/70 border border-[#D89B1D]/20 rounded-2xl p-5 shadow-xl">

          <div className="grid md:grid-cols-3 gap-5 text-center text-sm">

            <div className="flex items-center justify-center gap-2 text-[#E9DFC8]/80">
              <FaBook className="text-[#D89B1D]" />

              <span>
                Memoir • Survival • Resilience
              </span>
            </div>

            <div className="flex items-center justify-center gap-2 text-[#E9DFC8]/80">
              <FaHeart className="text-[#B83333]" />

              <span>
                © 2025 Marie Daramy. All rights reserved.
              </span>
            </div>

            <div className="flex items-center justify-center gap-2 text-[#E9DFC8]/80">
              <FaStar className="text-[#D89B1D]" />

              <span>
                Stories Rooted in Courage & Healing
              </span>
            </div>

          </div>

        </div>

        {/* BOTTOM */}
        <div className="text-center border-t border-[#D89B1D]/10 pt-8">

          <div className="flex items-center justify-center gap-3 text-[#E9DFC8]/70 text-sm">

            <FaHeart className="text-[#B83333] animate-pulse" />

            <span>
              Written with truth, strength, and remembrance.
            </span>

            <FaHeart className="text-[#B83333] animate-pulse" />

          </div>

          <p className="mt-4 text-[#F3C14B] uppercase tracking-[0.25em] text-xs">
            The Bleeding Palm Tree
          </p>

        </div>

      </div>

      <style>{`
        @keyframes float-slow {
          0%, 100% {
            transform: translateY(0px);
          }

          50% {
            transform: translateY(-12px);
          }
        }

        @keyframes float-delayed {
          0%, 100% {
            transform: translateY(0px);
          }

          50% {
            transform: translateY(-18px);
          }
        }

        .animate-float-slow {
          animation: float-slow 6s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 7s ease-in-out infinite;
        }
      `}</style>
    </footer>
  );
};

export default Footer;