import { useState, useEffect } from "react";
import { useTranslation } from 'react-i18next';

const MiniHeroNav = ({
  scrollToAbout,
  scrollToAchievements,
  scrollToContact,
  activeSection,
}) => {
  const { t } = useTranslation();
  const [hovered, setHovered] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  // opacity on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 120);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getBgColor = (key) => {
    if (activeSection === key) return "bg-[var(--accent-primary)] text-[#0A0D14]";
    if (hovered === key) return "bg-[var(--border-subtle)] text-[var(--text-primary)]";
    return "bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]";
  };

  return (
    <div
      className={`
        fixed top-20 left-1/2 -translate-x-1/2 z-50
        transition-all duration-500
        ${scrolled ? "opacity-80 scale-95" : "opacity-100 scale-100"}
      `}
    >
      <div
        className="
          flex gap-3 px-4 py-2 rounded-full
          bg-[#0A0D14CC]
          backdrop-blur-lg
          border border-[var(--border-subtle)]
          shadow-[0_4px_30px_#00000080]
        "
      >
        {/* ABOUT */}
        <button
          onMouseEnter={() => setHovered("about")}
          onMouseLeave={() => setHovered(null)}
          onClick={scrollToAbout}
          className={`px-5 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${getBgColor("about")}`}
        >
          {t('nav.mini.aboutUs')}
        </button>

        {/* ACHIEVEMENTS */}
        <button
          onMouseEnter={() => setHovered("achievements")}
          onMouseLeave={() => setHovered(null)}
          onClick={scrollToAchievements}
          className={`px-5 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${getBgColor("achievements")}`}
        >
          {t('nav.mini.achievements')}
        </button>

        {/* CONTACT */}
        <button
          onMouseEnter={() => setHovered("contact")}
          onMouseLeave={() => setHovered(null)}
          onClick={scrollToContact}
          className={`px-5 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${getBgColor("contact")}`}
        >
          {t('nav.mini.contactUs')}
        </button>
      </div>
    </div>
  );
};

export default MiniHeroNav;
