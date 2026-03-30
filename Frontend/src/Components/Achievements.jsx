import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from 'react-i18next';

/* ---------- COMPONENT ---------- */
export default function Achievements() {
  const { t } = useTranslation();
  const sectionRefs = useRef([]);
  const [visibleItems, setVisibleItems] = useState([]);

  /* ---------- DATA (Translated) ---------- */
  const achievementsData = [
    {
      subject: t('achievements.item1.title'),
      content: t('achievements.item1.content'),
      image:
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
    },
    {
      subject: t('achievements.item2.title'),
      content: t('achievements.item2.content'),
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978"
    },
    {
      subject: t('achievements.item3.title'),
      content: t('achievements.item3.content'),
      image:
        "https://images.unsplash.com/photo-1524178232363-1fb2b075b655"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.dataset.index);
          if (entry.isIntersecting) {
            setVisibleItems((prev) =>
              prev.includes(index) ? prev : [...prev, index]
            );
          }
        });
      },
      { threshold: 0.3 }
    );

    sectionRefs.current.forEach((el) => el && observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="w-full py-20 bg-[var(--bg-base)]">
      {/* Heading */}
      <div
        data-animate
        className="text-center mb-16"
      >
        <h2 className="section-heading text-[var(--text-primary)] drop-shadow-[0_0_12px_var(--accent-glow)]">
          {t('achievements.heading')}
        </h2>
        <div className="w-24 h-1 bg-[var(--accent-primary)] mx-auto mt-4 rounded-full shadow-[0_0_10px_var(--accent-glow)]" />
      </div>

      {/* Achievement Blocks */}
      <div className="max-w-6xl mx-auto px-6">
        {achievementsData.map((item, index) => {
          const reverse = index % 2 !== 0;
          const isVisible = visibleItems.includes(index);

          return (
            <div
              key={index}
              ref={(el) => (sectionRefs.current[index] = el)}
              data-index={index}
              className={`flex flex-col md:flex-row ${
                reverse ? "md:flex-row-reverse" : ""
              } items-center gap-10 mb-20`}
            >
              {/* Text */}
                <div
                className="md:w-1/2"
              >
                <h3 className="text-2xl font-semibold text-[var(--accent-primary)] mb-4">
                  {item.subject}
                </h3>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  {item.content}
                </p>
              </div>

              {/* Image */}
              <div
                className="md:w-1/2"
              >
                <div className="rounded-2xl overflow-hidden shadow-[0_0_20px_var(--accent-glow)] border border-[var(--border-subtle)]">
                  <img
                    src={item.image}
                    alt={item.subject}
                    className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500 mix-blend-screen opacity-90"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
