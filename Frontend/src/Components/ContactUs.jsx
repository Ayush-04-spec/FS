import { motion } from "framer-motion";
import { useTranslation } from 'react-i18next';

export default function ContactUs() {
  const { t } = useTranslation();

  return (
    <section className="w-full py-24 bg-[var(--bg-base)]">
      <div className="max-w-5xl mx-auto px-6">

        <div
          data-animate
          className="
            relative
            card
            p-12
          "
        >
          {/* Glow Ring removed, handled by card hover */}

          {/* Content */}
          <div className="relative text-center">
            <h2 className="section-heading text-[var(--accent-primary)] mb-4 drop-shadow-[0_0_12px_var(--accent-glow)]">
              {t('contact.heading')}
            </h2>

            <p className="text-[var(--text-secondary)] max-w-2xl mx-auto mb-10 leading-relaxed">
              {t('contact.description')}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center gap-5">
              <a
                href="tel:+918275224127"
                className="btn-primary"
              >
                {t('contact.button.call')}
              </a>

              <a
                href="https://wa.me/918275224127"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary !bg-[var(--bg-elevated)] !text-[var(--accent-cold)] !border !border-[var(--border-subtle)] hover:!border-[var(--accent-cold)]"
              >
                {t('contact.button.whatsapp')}
              </a>

              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
    