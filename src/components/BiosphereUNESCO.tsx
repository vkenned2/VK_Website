"use client";

import { motion } from "framer-motion";
import { Globe2, Award, Landmark, Plane, Users, ArrowUpRight } from "lucide-react";

const BIOSPHERE_ITEMS = [
  {
    icon: Users,
    badge: "Governance & Focal Point",
    period: "2025 – Present",
    title: "U.S. Biosphere Network: National Policy Board, Youth Core Committee & Focal Point",
    description:
      "Serve on the National Policy Board and Youth Core Committee of the U.S. Biosphere Network (USBN), and as a focal point connecting national conservation policy with site-level biosphere managers and partners across U.S. biosphere regions.",
  },
  {
    icon: Award,
    badge: "2026 UNESCO Nomination",
    period: "2026",
    title: "UNESCO MAB Young Scientists Award Nominee",
    description:
      "Nominated by the U.S. Biosphere Network National Policy Board to represent the United States for the global UNESCO Man and the Biosphere (MAB) Young Scientists Award, recognizing actionable spatial science for protected-area adaptation planning.",
  },
  {
    icon: Landmark,
    badge: "Executive Briefing",
    period: "2026",
    title: "U.S. Biosphere Network & UNESCO Working Groups Briefing",
    description:
      "Authored the national gap analysis behind the Network’s policy position and briefed USBN leadership, federal agency partners, and UNESCO working groups on national conservation target performance and how biosphere regions can plan for climate refugia.",
  },
  {
    icon: Plane,
    badge: "UN Delegation",
    period: "February 2027",
    title: "February 2027 UN Delegate Trip",
    description:
      "Selected to serve on the February 2027 UN delegate trip, bringing U.S. Biosphere Network youth perspectives and climate-adaptation decision-support evidence into international biodiversity and biosphere governance discussions.",
  },
];

export default function BiosphereUNESCO() {
  return (
    <section
      id="biosphere"
      aria-label="Biosphere and UNESCO"
      className="relative z-20 py-20 md:py-28 px-6 md:px-12 lg:px-24 bg-[#121212] w-full border-t border-white/5"
    >
      {/* Subtle radial gradient accent */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_75%_55%_at_50%_25%,rgba(16,185,129,0.06),rgba(18,18,18,0))]" />

      <div className="max-w-7xl mx-auto relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <Globe2 className="w-4 h-4 text-emerald-400" />
              <span className="text-xs uppercase tracking-[0.4em] text-emerald-400 font-semibold">
                U.S. Biosphere Network &amp; International Policy
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white">
              Biosphere &amp; <span className="font-semibold">UNESCO.</span>
            </h2>
          </div>
          <p className="text-[#86868b] text-sm md:text-base max-w-md font-light leading-relaxed">
            Co-producing actionable science and decision-support tools with the U.S. Biosphere Network and UNESCO Man and the Biosphere (MAB) partners.
          </p>
        </motion.div>

        {/* 4-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BIOSPHERE_ITEMS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card p-6 md:p-8 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-emerald-500/35 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-3 py-1 rounded-full font-medium">
                      <Icon className="w-3.5 h-3.5 text-emerald-400" />
                      {item.badge}
                    </span>
                    <span className="text-xs font-mono text-[#86868b]">{item.period}</span>
                  </div>

                  <h3 className="text-lg md:text-xl font-medium text-white mb-3 leading-snug group-hover:text-emerald-200 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs md:text-sm text-white/75 font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Link down to Room to Move Dashboard */}
        <div className="mt-8 flex justify-end">
          <a
            href="#work"
            className="inline-flex items-center gap-2 text-xs font-mono text-emerald-300 hover:text-emerald-200 transition-colors"
          >
            <span>Explore the Room to Move biosphere dashboard under Selected Works</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
