"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TELEDRAMAS } from "@/data/works";
import { TRANSLATIONS } from "@/data/profile";
import { useLanguage } from "@/hooks/useLanguage";
import { FilterBar, type DecadeFilter, type RoleFilter } from "@/components/ui/FilterBar";
import { WorkCard } from "@/components/ui/WorkCard";
import { SectionReveal } from "@/components/animations/SectionReveal";

/**
 * Filterable teledrama showcase grid (all serials, newest first: 2026 → 2001)
 * with animated Framer Motion layout transitions.
 */
export function WorksGrid() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("All");
  const [decadeFilter, setDecadeFilter] = useState<DecadeFilter>("All");

  // Newest first (2026 -> 2001). Reverse first so that, within the same year,
  // the later entry in the data file also appears first (sort is stable).
  const sortedWorks = useMemo(
    () => [...TELEDRAMAS].reverse().sort((a, b) => (b.year ?? 0) - (a.year ?? 0)),
    []
  );

  const filteredWorks = useMemo(() => {
    return sortedWorks.filter((item) => {
      const roleMatch =
        roleFilter === "All" || item.roles.includes(roleFilter);
      const decadeMatch =
        decadeFilter === "All" || item.decade === decadeFilter;
      return roleMatch && decadeMatch;
    });
  }, [sortedWorks, roleFilter, decadeFilter]);

  return (
    <section
      id="works"
      className="relative overflow-hidden border-t border-white/[0.04] bg-[#050B14] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-[15%] h-[420px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(46,155,255,0.1)_0%,transparent_72%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <SectionReveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.35em] text-[#2E9BFF] uppercase">
                2001 – UPCOMING
              </span>
              <h2
                className={`mt-2 font-[family-name:var(--font-montserrat)] text-xl font-light tracking-[0.28em] text-white uppercase sm:text-2xl ${
                  lang === "si" ? "font-[family-name:var(--font-sinhala)] tracking-normal" : ""
                }`}
              >
                {t.worksTitle}{" "}
                <span className="text-[#2E9BFF]">{t.worksHighlight}</span>
              </h2>
              <div className="mt-3.5 h-[1.5px] w-10 bg-[#2E9BFF]" />
            </div>

            <p className="max-w-sm text-xs font-light leading-relaxed text-[#8FA3B8]">
              Filter across more than two decades of Sri Lankan television serials
              by creative role or broadcast era.
            </p>
          </div>
        </SectionReveal>

        <FilterBar
          roleFilter={roleFilter}
          decadeFilter={decadeFilter}
          onRoleChange={setRoleFilter}
          onDecadeChange={setDecadeFilter}
          totalCount={filteredWorks.length}
        />

        <motion.div
          layout
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredWorks.map((work) => (
              <WorkCard key={work.id} work={work} />
            ))}
          </AnimatePresence>
        </motion.div>


        {filteredWorks.length === 0 && (
          <div className="clinical-card mt-6 p-10 text-center">
            <p className="text-sm font-light text-[#8FA3B8]">
              No teledramas match that exact combination. Try resetting one of the filters.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
