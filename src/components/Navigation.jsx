import React, { useState, useEffect } from "react";
import {
  FaBars,
  FaTimes,
  FaLeaf,
} from "react-icons/fa";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { name: "HOME", href: "#home", id: "home" },
    { name: "BOOKS", href: "#books", id: "books" },
    { name: "ABOUT", href: "#about", id: "about" },
    { name: "CONTACT", href: "#contact", id: "contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;

      setScrolled(window.scrollY > 30);

      const bottomReached =
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 10;

      if (bottomReached) {
        setActiveTab("contact");
        return;
      }

      let currentSection = "home";

      navItems.forEach((item) => {
        const element = document.getElementById(item.id);

        if (element && scrollPosition >= element.offsetTop) {
          currentSection = item.id;
        }
      });

      setActiveTab(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (e, href, id) => {
    e.preventDefault();

    setActiveTab(id);

    const element = document.querySelector(href);

    if (element) {
      const navHeight = 90;
      const elementPosition = element.offsetTop - navHeight;

      window.scrollTo({
        top: elementPosition,
        behavior: "smooth",
      });
    }

    setIsMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#1B140F]/95 backdrop-blur-xl shadow-2xl border-b border-[#D89B1D]/20"
          : "bg-gradient-to-b from-[#1B140F]/90 to-transparent"
      }`}
    >

      {/* GOLDEN TOP LINE */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#355E3B] via-[#D89B1D] to-[#8B1E1E]"></div>

      <div className="container-custom mx-auto px-6 flex items-center justify-between h-[88px] relative">

        {/* LOGO */}
        <a
          href="#home"
          onClick={(e) => handleClick(e, "#home", "home")}
          className="flex items-center gap-4 group"
        >

          {/* LOGO ICON */}
          <div className="relative">

            <div className="w-[72px] h-[72px] rounded-full bg-gradient-to-br from-[#8B1E1E] via-[#5C1111] to-[#1B140F] border-2 border-[#D89B1D] flex items-center justify-center shadow-2xl group-hover:scale-105 transition-all duration-300">

              <div className="relative flex items-center justify-center">

                <span className="absolute text-[#F3C14B] text-4xl font-black leading-none -translate-x-[8px] -translate-y-[5px]">
                  M
                </span>

                <span className="absolute text-[#F7F3EA] text-4xl font-black leading-none translate-x-[10px] translate-y-[7px] opacity-90">
                  D
                </span>

              </div>
            </div>

            {/* SMALL LEAF */}
            <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-[#355E3B] border border-[#D89B1D] flex items-center justify-center shadow-lg">
              <FaLeaf className="text-[#F3C14B] text-xs" />
            </div>

          </div>

          {/* TEXT */}
          <div className="hidden sm:block">
            <h1 className="text-[#F3C14B] text-xl font-black tracking-[0.18em] uppercase leading-none">
              Marie Daramy
            </h1>

            <p className="text-[#E9DFC8]/70 text-xs uppercase tracking-[0.35em] mt-2">
              Author • Survivor • Storyteller
            </p>
          </div>
        </a>

        {/* DESKTOP NAV */}
        <div className="hidden md:flex items-center gap-8">

          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => handleClick(e, item.href, item.id)}
              className={`relative text-[13px] font-bold tracking-[0.2em] uppercase transition-all duration-300 pb-2 ${
                activeTab === item.id
                  ? "text-[#F3C14B]"
                  : "text-[#F7F3EA]/70 hover:text-[#F3C14B]"
              }`}
            >
              {item.name}

              {/* ACTIVE LINE */}
              <span
                className={`absolute left-0 -bottom-[2px] h-[2px] bg-gradient-to-r from-[#355E3B] via-[#D89B1D] to-[#8B1E1E] transition-all duration-300 ${
                  activeTab === item.id
                    ? "w-full opacity-100"
                    : "w-0 opacity-0"
                }`}
              ></span>
            </a>
          ))}
        </div>

        {/* MOBILE BUTTON */}
        <button
          className="md:hidden w-11 h-11 rounded-full border border-[#D89B1D]/30 bg-[#2A1E17]/70 flex items-center justify-center text-[#F3C14B]"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </div>

      {/* MOBILE NAV */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          isMenuOpen
            ? "max-h-[500px] opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-[#1B140F]/98 backdrop-blur-xl border-t border-[#D89B1D]/10 px-6 py-6 flex flex-col gap-5 shadow-2xl">

          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => handleClick(e, item.href, item.id)}
              className={`relative text-sm font-bold tracking-[0.18em] uppercase transition-all duration-300 ${
                activeTab === item.id
                  ? "text-[#F3C14B] pl-3"
                  : "text-[#F7F3EA]/70 hover:text-[#F3C14B]"
              }`}
            >
              {activeTab === item.id && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#B83333]"></span>
              )}

              {item.name}
            </a>
          ))}

        </div>
      </div>
    </nav>
  );
};

export default Navigation;