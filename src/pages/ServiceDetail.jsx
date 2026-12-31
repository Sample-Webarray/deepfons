import React, { useRef } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SERVICES_DATA, getServiceBySlug } from '../data/services';

const BASE = import.meta.env.BASE_URL;
const EASE = [0.16, 1, 0.3, 1];

function ServicePillarCard({ item, idx, total, progress }) {
  const start = idx / total;
  const targetScale = 1 - (total - 1 - idx) * 0.025;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);

  return (
    <div
      className="sticky"
      style={{
        top: `calc(var(--nav) + 28px + ${idx * 14}px)`,
        zIndex: idx + 1,
      }}
    >
      <motion.article
        style={{ scale, transformOrigin: 'top center' }}
        className="card m-nolift justify-between p-6 md:p-8 bg-[#141414] border border-[var(--line)] shadow-[0_-12px_32px_rgba(0,0,0,0.75)]"
      >
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="df-h3 text-[var(--ink)]">{item.t}</h3>
          <span className="text-[13px] font-medium tabular-nums text-[var(--muted)] shrink-0">
            0{idx + 1} / 0{total}
          </span>
        </div>
        <p className="text-[16px] leading-[1.6] text-[var(--muted)] mt-5 max-w-[46ch]">{item.d}</p>
      </motion.article>
    </div>
  );
}

export default function ServiceDetail({ onNavigateSection }) {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);
  const heroRef = useRef(null);
  const deckRef = useRef(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroBgY = useTransform(heroScroll, [0, 1], ['0%', '16%']);
  const heroBgScale = useTransform(heroScroll, [0, 1], [1.04, 1.12]);

  const { scrollYProgress: deckScroll } = useScroll({
    target: deckRef,
    offset: ['start 75%', 'end end'],
  });

  if (!service) {
    return <Navigate to="/" replace />;
  }

  const otherServices = SERVICES_DATA.filter((s) => s.slug !== service.slug);

  return (
    <main id="top" tabIndex={-1} className="outline-none">
      {/* 1. SERVICE HERO (Uses ONLY hero-studio.jpg background + Apple-inspired choreography) */}
      <section
        ref={heroRef}
        className="relative min-h-[82svh] lg:min-h-[88svh] flex flex-col justify-between pt-[calc(var(--nav)+56px)] md:pt-[calc(var(--nav)+80px)] pb-8 md:pb-12 overflow-hidden bg-[#000000]"
        aria-labelledby="service-hero-h"
      >
        <motion.div
          key={service.slug}
          initial={{
            opacity: 0.3,
            scale: 1.12,
            filter: 'blur(10px)',
            clipPath: 'inset(6% 10% 6% 10% round 20px)',
          }}
          animate={{
            opacity: 1,
            scale: 1.03,
            filter: 'blur(0px)',
            clipPath: 'inset(0% 0% 0% 0% round 0px)',
          }}
          transition={{ duration: 1.15, ease: EASE }}
          style={{ y: heroBgY, scale: heroBgScale }}
          className="pointer-events-none absolute inset-0 z-0 will-change-transform"
        >
          <img
            src={`${BASE}assets/img/hero-studio.jpg`}
            sizes="100vw"
            width="896"
            height="1200"
            alt="Deepfons monochrome architectural studio backdrop"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-center opacity-65"
          />
        </motion.div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.38)_0%,rgba(0,0,0,0.8)_75%,#000000_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-black/75 via-black/35 to-black"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 z-[2] opacity-[0.03]"
          style={{
            backgroundImage: `url("${BASE}deepfons_pattern_tile_FFFFFF.svg")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '200px 200px',
          }}
        />

        <div className="wrap relative z-10 w-full my-auto flex flex-col items-center text-center">
          <div className="max-w-[820px] flex flex-col items-center">
            <motion.p
              key={`${service.slug}-kicker`}
              initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.6, delay: 0.14, ease: EASE }}
              className="inline-flex items-center gap-2.5 text-[13px] md:text-[15px] font-medium tracking-[-0.01em] text-[#f5f5f7] mb-4"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#ffffff]" aria-hidden="true" />
              {service.num} · {service.title}
            </motion.p>

            <h1
              id="service-hero-h"
              className="text-[clamp(40px,5.8vw,76px)] leading-[1.05] tracking-[-0.04em] font-semibold text-[#f5f5f7] m-0"
            >
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  key={`${service.slug}-h1`}
                  className="block will-change-transform"
                  initial={{ y: '115%', opacity: 0, filter: 'blur(6px)' }}
                  animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                  transition={{ duration: 0.85, delay: 0.22, ease: EASE }}
                >
                  {service.headline}
                </motion.span>
              </span>
            </h1>

            <motion.p
              key={`${service.slug}-lead`}
              initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.65, delay: 0.42, ease: EASE }}
              className="mt-5 text-[clamp(18px,1.5vw,21px)] leading-[1.45] tracking-[-0.016em] text-[#a1a1a6] max-w-[48ch] m-0"
            >
              {service.lead}
            </motion.p>

            <motion.div
              key={`${service.slug}-cta`}
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.54, ease: EASE }}
              className="mt-8 flex flex-wrap items-center justify-center gap-4 md:gap-6"
            >
              <a
                href="#contact"
                onClick={(e) => onNavigateSection(e, '#contact')}
                className="btn btn--primary !rounded-full !px-6 !h-11 !text-[15px] !font-medium"
              >
                Start a Project
                <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                  <path className="m-arrow__stem" d="M1 6h8" />
                  <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
                </svg>
              </a>
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#f5f5f7] hover:text-[#ffffff] hover:underline underline-offset-4 transition-colors px-2 py-2"
              >
                <span aria-hidden="true">‹</span>
                Back to Home
              </Link>
            </motion.div>
          </div>
        </div>

        <div className="wrap relative z-10 w-full mt-10">
          <div className="pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-[13px]">
            <span className="text-[#a1a1a6]">{service.tag}</span>
            <span className="text-[#86868b] hidden sm:inline">Scroll to explore ↓</span>
          </div>
        </div>
      </section>

      {/* 2. APPROACH & IDEAL FIT */}
      <section className="section section--flow ground-surface" aria-labelledby="overview-h">
        <div className="wrap">
          <div className="grid grid--top gap-y-10">
            <div className="span-6 flex flex-col gap-5" data-aos="fade-up">
              <p className="t-label">Overview</p>
              <h2 id="overview-h">Built around your goals, not a template.</h2>
              <p className="t-lead text-[#a1a1a6] max-w-[46ch]">{service.overview}</p>
            </div>

            <div className="span-6 df-start-7 flex flex-col gap-6" data-aos="fade-up" data-aos-delay="90">
              <div className="p-6 md:p-8 rounded-[16px] bg-[#1f1f1f] border border-[var(--line)] flex flex-col gap-5">
                <span className="t-label">Ideal For</span>
                <ul className="flex flex-col gap-3.5">
                  {service.idealFor.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-[16px] leading-[1.5] text-[#f5f5f7]"
                    >
                      <span className="text-[#a1a1a6] mt-0.5" aria-hidden="true">—</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 md:p-8 rounded-[16px] bg-[#141414] border border-[var(--line)] flex flex-col gap-4">
                <span className="t-label">Standard Deliverables</span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.deliverables.map((deliv, idx) => (
                    <li
                      key={deliv}
                      className="pt-3 border-t border-[var(--line)] flex items-baseline gap-2.5 text-[15px] text-[#f5f5f7]"
                    >
                      <span className="text-[12px] tabular-nums text-[#86868b]">0{idx + 1}</span>
                      <span>{deliv}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE PILLARS (Sticky Card Stack Scroll) */}
      <section className="section section--flow ground-base" aria-labelledby="pillars-h">
        <div className="wrap">
          <div className="grid grid--top gap-y-10">
            <div
              className="span-5 lg:sticky lg:top-[calc(var(--nav)+40px)] self-start flex flex-col gap-5"
              data-aos="fade-up"
            >
              <p className="t-label">What&apos;s Included</p>
              <h2 id="pillars-h">Core disciplines in {service.title}.</h2>
              <p className="t-lead text-[#a1a1a6] max-w-[38ch]">
                Every engagement is structured so strategy, craft, and technical execution stay connected.
              </p>
              <div className="pt-2">
                <a
                  href="#contact"
                  onClick={(e) => onNavigateSection(e, '#contact')}
                  className="btn btn--primary !rounded-full"
                >
                  Discuss {service.title}
                  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                    <path className="m-arrow__stem" d="M1 6h8" />
                    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="span-7 df-start-6">
              <div ref={deckRef} className="flex flex-col gap-6 pb-8">
                {service.pillars.map((item, idx) => (
                  <ServicePillarCard
                    key={item.t}
                    item={item}
                    idx={idx}
                    total={service.pillars.length}
                    progress={deckScroll}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CONNECTED SERVICES */}
      <section className="section section--flow ground-surface" aria-labelledby="related-h">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10" data-aos="fade-up">
            <div className="flex flex-col gap-3">
              <p className="t-label">Explore More</p>
              <h2 id="related-h">Connected capabilities.</h2>
            </div>
            <a
              href="#contact"
              onClick={(e) => onNavigateSection(e, '#contact')}
              className="btn btn--secondary !rounded-full"
            >
              Start a Project →
            </a>
          </div>

          <div className="grid gap-y-6">
            {otherServices.map((other, idx) => (
              <Link
                key={other.slug}
                to={`/services/${other.slug}`}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
                className="span-4 card p-6 justify-between gap-4 hover:border-white/30 transition-colors group"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[12px] font-medium tabular-nums text-[#86868b]">
                    {other.num} · {other.tag}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-[16px] text-[#86868b] group-hover:text-white group-hover:translate-x-0.5 transition-all"
                  >
                    →
                  </span>
                </div>
                <h3 className="df-h3 text-[#f5f5f7]">{other.title}</h3>
                <p className="text-[15px] leading-[1.55] text-[#a1a1a6]">{other.lead}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
