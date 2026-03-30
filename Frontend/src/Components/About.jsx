import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from 'react-i18next';

export default function About() {
  const { t } = useTranslation();

  return (
    <section className="w-full py-20 bg-[var(--bg-base)]">
      {/* Heading */}
      <div
        data-animate
        className="text-center mb-14"
      >
        <h2 className="section-heading text-[var(--text-primary)] drop-shadow-[0_0_12px_var(--accent-glow)]">
          {t('about.heading')}
        </h2>
        <div className="w-24 h-1 bg-[var(--accent-primary)] mx-auto mt-4 rounded-full shadow-[0_0_10px_var(--accent-glow)]" />
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        {/* Card 1 */}
        <div
          data-animate
          className="card text-[var(--text-primary)]"
        >
          <h3 className="text-xl font-semibold mb-4 text-[var(--accent-primary)]">{t('about.card1.title')}</h3>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {t('about.card1.content')}
          </p>
        </div>

        {/* Card 2 */}
        <div
          data-animate
          className="card text-[var(--text-primary)]"
        >
          <h3 className="text-xl font-semibold mb-4 text-[var(--accent-cold)]">
            {t('about.card2.title')}
          </h3>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {t('about.card2.content')}
          </p>
        </div>

        {/* Card 3 */}
        <div
          data-animate
          className="card text-[var(--text-primary)]"
        >
          <h3 className="text-xl font-semibold mb-4 text-[var(--accent-primary)]">{t('about.card3.title')}</h3>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {t('about.card3.content')}
          </p>
        </div>
      </div>

      {/* CTA synced with footer */}
      <div
        data-animate
        className="max-w-4xl mx-auto mt-16 px-6"
      >
        <div className="card text-[var(--text-primary)] text-center flex flex-col items-center">
          <p className="text-lg mb-6 drop-shadow-[0_0_8px_var(--accent-glow)]">
            {t('about.cta.text')}
          </p>
          <button className="btn-primary" onClick={() => window.scrollTo(0, 0)}>
            {t('about.cta.button')}
          </button>
        </div>
      </div>
    </section>
  );
}
