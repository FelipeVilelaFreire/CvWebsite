"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import { useLanguage } from "@/lib/LanguageContext";

export default function LanguagesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const { t } = useLanguage();

  const items = [
    { key: "english" as const,    flag: "gb" },
    { key: "german" as const,     flag: "de" },
    { key: "portuguese" as const, flag: "br" },
    { key: "spanish" as const,    flag: "es" },
  ] as const;

  return (
    <section ref={ref} className="relative py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-sm font-semibold text-cyan-600 dark:text-cyan-400 tracking-[0.2em] uppercase mb-8 transition-colors duration-300"
          >
            {t.sections.languages}
          </motion.p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 items-stretch">
            {items.map(({ key, flag }, i) => {
              const lang = t.langs[key];
              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 28 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="h-full min-h-[150px] sm:min-h-[200px]"
                >
                  <GlassCard className="h-full">
                    <div className="p-3 sm:p-6 text-center flex flex-col items-center justify-center gap-1.5 sm:gap-2 h-full">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/flags/${flag}.svg`} alt="" width={48} height={32} className="block w-10 sm:w-[3.2rem] h-auto aspect-[3/2] object-cover rounded-md shadow-md ring-1 ring-black/10 dark:ring-white/20 transition-transform duration-300 hover:scale-110" />
                      <div className="text-zinc-900 dark:text-white font-semibold text-sm transition-colors duration-300">
                        {lang.name}
                      </div>
                      <div className="text-zinc-500 dark:text-zinc-300 text-xs font-medium transition-colors duration-300">
                        {lang.level}
                      </div>
                      {lang.note && (
                        <span className="text-zinc-400 dark:text-zinc-400 text-[10px] transition-colors duration-300">
                          {lang.note}
                        </span>
                      )}
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>
    </section>
  );
}
