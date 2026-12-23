'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useMotionValueEvent, useScroll } from 'framer-motion';
import { Code } from 'lucide-react';
import { assetPath } from '@/lib/paths';
import { useMobileOptimization } from '@/hooks/useMobileOptimization';

// ============================================
// EXPERIENCE TYPE
// ============================================
type ExperienceItem = {
  year: string;
  role: string;
  company: string;
  period?: string;
  description: string;
  highlights?: string[];
  techStack?: string[];
  color: 'violet' | 'blue' | 'orange' | 'sky';
};

// ============================================
// EXPERIENCES DATA
// ============================================
const experiences: ExperienceItem[] = [
  {
    year: '2011',
    role: 'Web Developer',
    company: 'Exposure Promotions · London, UK',
    period: 'February 2011 – November 2011',
    description:
      'Facebook and phone app development, CMS work and web design for major brands including Coca-Cola, Levi’s, Heineken, Umbro and Bulmers.',
    techStack: ['WordPress', 'PHP', 'MySQL', 'CSS', 'JavaScript', 'XML', 'iPhone apps'],
    color: 'violet',
  },
  {
    year: '2011',
    role: 'Frontend Developer',
    company: 'Hogarth Worldwide · London, UK',
    period: 'November 2011 – August 2013',
    description:
      'Created and developed web solutions and applications for Santander Bank UK in a highly competitive environment.',
    techStack: ['XHTML', 'CSS', 'jQuery', 'AJAX', 'CodeIgniter', 'PHP', 'Symfony2', 'Drupal', 'Photoshop'],
    color: 'orange',
  },
  {
    year: '2013',
    role: 'Lead Frontend Developer',
    company: 'Bravand · London, UK',
    period: 'September 2013 – November 2013',
    description:
      'Built a responsive, mobile-first single-page site with CSS3 animations and parallax scrolling for Magners Irish Cider.',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'JSON', 'jQuery', 'Responsive Design'],
    color: 'blue',
  },
  {
    year: '2014',
    role: 'Frontend Developer',
    company: 'EF Education First · London, UK',
    period: 'January 2014 – September 2014',
    description:
      'Senior frontend web developer creating a Facebook-like internal social network for Hult International Business School.',
    techStack: ['HTML5', 'CSS3', 'LESS', 'JavaScript', 'Knockout.js', 'jQuery', 'Grunt', 'PHP'],
    color: 'violet',
  },
  {
    year: '2014',
    role: 'Frontend Lead Developer',
    company: 'New Look · London, UK',
    period: 'September 2014 – December 2016',
    description:
      'Freelance team lead on a rolling contract — extended from an initial 3 months to over 2 years — for the migration of newlook.com to AngularJS.',
    highlights: [
      'Platform Migration: Led the frontend team moving the company’s main e-commerce site to AngularJS.',
      'Campaigns: Built web apps for seasonal campaigns like Christmas and Halloween.',
    ],
    techStack: ['AngularJS', 'JavaScript', 'HTML5', 'CSS3', 'jQuery', 'Bootstrap 3', 'Grunt', 'Git'],
    color: 'orange',
  },
  {
    year: '2017',
    role: 'Software Developer',
    company: 'William Hill · Gibraltar',
    period: 'January 2017 – December 2022',
    description:
      'Worked on betting applications using React, TypeScript, Node.js, Redux and RxJS in an agile, scrum-based environment.',
    highlights: [
      'Engineering: Built and tested betting apps with React, TypeScript, Node.js, Redux, RxJS, Webpack, Jest, React Testing Library and Storybook.',
      'DevOps: Created repositories, owned unit testing, releases and cloud deployment using GitLab CI/CD, Docker and AWS.',
      'Agile Delivery: Scrum ceremonies and JIRA-driven planning across cross-functional teams.',
    ],
    techStack: ['React', 'TypeScript', 'Redux', 'RxJS', 'Node.js', 'Webpack', 'Jest', 'Storybook', 'GitLab CI/CD', 'Docker', 'AWS'],
    color: 'blue',
  },
  {
    year: '2023',
    role: 'Senior Software Engineer',
    company: 'Casumo · Malta (remote)',
    period: 'January 2023 – Present',
    description:
      'Building a server-side rendered casino site with a microfrontends architecture, with ownership of the full project workflow from design to deployment.',
    highlights: [
      'Architecture: Microfrontends design using Node.js, React, TypeScript, Svelte and Vite, rendered on the server.',
      'State & Data: State management with Redux and React Context, GraphQL and Tailwind CSS.',
      'Quality & Delivery: Vitest, Jest and Playwright testing; CI/CD with GitHub Actions; performance optimisation and error handling.',
      'AI-Assisted Development: Daily work with Claude Code and GitHub Copilot.',
    ],
    techStack: ['Node.js', 'React', 'TypeScript', 'Svelte', 'Vite', 'Redux', 'GraphQL', 'Tailwind CSS', 'Vitest', 'Jest', 'Playwright', 'GitHub Actions'],
    color: 'violet',
  },
  {
    year: '∞',
    role: 'Lifelong Learner',
    company: 'Continuous Growth',
    period: 'Always',
    description:
      'In this fast-paced field, I continue to grow and learn every day — currently going deep on AI engineering, LLM agents and prompting, and on how AI assistants change the way we build software.',
    highlights: [
      'Continuous Growth: Always expanding my skill set to stay ahead in the ever-evolving tech landscape.',
      'Full-Stack Mindset: Working across frontend, backend and CI/CD to deliver complete, reliable features.',
      'New Opportunities: Eager to take on challenges, learn new frameworks and contribute to impactful projects.',
    ],
    color: 'sky',
  },
];

// ============================================
// COLOR HELPER FUNCTION
// ============================================
const getColorClasses = (color: string) => {
  const colors = {
    violet: {
      gradient: 'from-violet-500 to-purple-600',
      bg: 'bg-violet-500',
      text: 'text-violet-600',
      border: 'border-violet-500/20',
    },
    blue: {
      gradient: 'from-blue-500 to-cyan-600',
      bg: 'bg-blue-500',
      text: 'text-blue-600',
      border: 'border-blue-500/20',
    },
    orange: {
      gradient: 'from-orange-600 to-pink-700',
      bg: 'bg-orange-500',
      text: 'text-orange-600',
      border: 'border-orange-500/20',
    },
    sky: {
      gradient: 'from-sky-500 to-blue-600',
      bg: 'bg-sky-500',
      text: 'text-sky-600',
      border: 'border-sky-500/20',
    },
  } as const;

  return colors[color as keyof typeof colors] ?? colors.violet;
};

// ============================================
// SCROLL-DRAWN TIMELINE LINE
// ============================================
// A segment of the timeline path. `v0`/`v1` is the vertical scroll range (in container pixels) over which it is drawn:
// vertical runs use their real y, and each crossing between cards is drawn while its own gap scrolls past.
type Segment =
  | { kind: 'line'; x0: number; y0: number; x1: number; y1: number; len: number; v0: number; v1: number }
  | { kind: 'arc'; cx: number; cy: number; a0: number; a1: number; len: number; v0: number; v1: number };
type TimelineGeometry = { d: string; width: number; height: number; segments: Segment[]; total: number };

const CORNER = 48;

// Position of an element relative to an ancestor, ignoring CSS transforms (so entrance animations don't skew it)
function offsetWithin(el: HTMLElement, ancestor: HTMLElement) {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = el;
  while (node && node !== ancestor) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y };
}

// Builds a path through every year badge: down the badge's outer edge, across the gap between cards, down to the next badge
function buildPath(container: HTMLElement): TimelineGeometry | null {
  const cards = Array.from(container.querySelectorAll<HTMLElement>('[data-timeline-card]'));
  const points = cards.flatMap((card) => {
    const badge = card.querySelector<HTMLElement>('[data-timeline-badge]');
    if (!badge || badge.offsetParent === null) return [];
    const b = offsetWithin(badge, container);
    const c = offsetWithin(card, container);
    return [{ x: b.x + badge.offsetWidth / 2, y: b.y + badge.offsetHeight / 2, cardTop: c.y, cardBottom: c.y + card.offsetHeight }];
  });
  if (points.length < 2) return null;

  const r = CORNER;
  const segments: Segment[] = [];
  const line = (x0: number, y0: number, x1: number, y1: number) =>
    segments.push({ kind: 'line', x0, y0, x1, y1, len: Math.hypot(x1 - x0, y1 - y0), v0: y0, v1: y1 });
  const arc = (cx: number, cy: number, a0: number, a1: number) =>
    segments.push({ kind: 'arc', cx, cy, a0, a1, len: (Math.PI / 2) * r, v0: 0, v1: 0 });

  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    const midY = (a.cardBottom + b.cardTop) / 2;
    const dir = Math.sign(b.x - a.x) || 1;

    line(a.x, a.y, a.x, midY - r);
    const crossingStart = segments.length;
    arc(a.x + dir * r, midY - r, dir > 0 ? Math.PI : 0, Math.PI / 2);
    line(a.x + dir * r, midY, b.x - dir * r, midY);
    arc(b.x - dir * r, midY + r, -Math.PI / 2, dir > 0 ? 0 : -Math.PI);

    // Spread the two corners and the horizontal run over the scroll range midY - r .. midY + r
    const crossing = segments.slice(crossingStart);
    const crossingLen = crossing.reduce((sum, seg) => sum + seg.len, 0);
    let acc = 0;
    for (const seg of crossing) {
      seg.v0 = midY - r + (2 * r * acc) / crossingLen;
      acc += seg.len;
      seg.v1 = midY - r + (2 * r * acc) / crossingLen;
    }
    line(b.x, midY + r, b.x, b.y);

    d += ` L ${a.x} ${midY - r} A ${r} ${r} 0 0 ${dir > 0 ? 0 : 1} ${a.x + dir * r} ${midY}`;
    d += ` L ${b.x - dir * r} ${midY} A ${r} ${r} 0 0 ${dir > 0 ? 1 : 0} ${b.x} ${midY + r} L ${b.x} ${b.y}`;
  }

  const total = segments.reduce((sum, seg) => sum + seg.len, 0);
  return { d, width: container.offsetWidth, height: container.offsetHeight, segments, total };
}

// Drawn length and tip position for a scroll position (in container pixels)
function locate(geo: TimelineGeometry, v: number) {
  let drawnLen = 0;
  for (const seg of geo.segments) {
    if (v <= seg.v1 || seg === geo.segments[geo.segments.length - 1]) {
      const f = Math.min(1, Math.max(0, (v - seg.v0) / (seg.v1 - seg.v0 || 1)));
      const point =
        seg.kind === 'line'
          ? { x: seg.x0 + (seg.x1 - seg.x0) * f, y: seg.y0 + (seg.y1 - seg.y0) * f }
          : (() => {
              const angle = seg.a0 + (seg.a1 - seg.a0) * f;
              return { x: seg.cx + CORNER * Math.cos(angle), y: seg.cy + CORNER * Math.sin(angle) };
            })();
      return { fraction: (drawnLen + seg.len * f) / geo.total, ...point };
    }
    drawnLen += seg.len;
  }
  return { fraction: 1, x: 0, y: 0 };
}

function TimelineLine({ containerRef, reduceMotion }: { containerRef: React.RefObject<HTMLDivElement | null>; reduceMotion: boolean }) {
  const [geo, setGeo] = useState<TimelineGeometry | null>(null);
  const drawn = useMotionValue(reduceMotion ? 1 : 0);
  const tipX = useMotionValue(0);
  const tipY = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start 65%', 'end 65%'] });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const measure = () => setGeo(buildPath(container));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, [containerRef]);

  const update = (progress: number) => {
    if (!geo) return;
    const { fraction, x, y } = locate(geo, reduceMotion ? Infinity : progress * geo.height);
    drawn.set(fraction);
    tipX.set(x);
    tipY.set(y);
  };

  useMotionValueEvent(scrollYProgress, 'change', update);
  useEffect(() => update(scrollYProgress.get()), [geo]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!geo) return null;

  return (
    <svg
      className="absolute inset-0 pointer-events-none hidden lg:block overflow-visible"
      width={geo.width}
      height={geo.height}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="timelineGradient" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={geo.height}>
          <stop offset="0%" stopColor="#3558e8" />
          <stop offset="50%" stopColor="#00a356" />
          <stop offset="100%" stopColor="#8fdb0b" />
        </linearGradient>
      </defs>
      {/* Full route, faint, so the path ahead is always visible */}
      <path d={geo.d} className="stroke-stone-300 dark:stroke-stone-700" strokeWidth={2} strokeDasharray="6 8" strokeLinecap="round" />
      {/* Scroll-driven progress */}
      <motion.path d={geo.d} stroke="url(#timelineGradient)" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" style={{ pathLength: drawn }} />
      {!reduceMotion && (
        <>
          <motion.circle r={12} cx={tipX} cy={tipY} fill="url(#timelineGradient)" opacity={0.25} />
          <motion.circle r={6} cx={tipX} cy={tipY} fill="url(#timelineGradient)" className="stroke-white dark:stroke-stone-900" strokeWidth={2} />
        </>
      )}
    </svg>
  );
}

// ============================================
// EXPERIENCE COMPONENT
// ============================================
export function Experience() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { shouldReduceMotion } = useMobileOptimization();

  return (
    <section
      id="experience"
      className="relative py-12 md:py-16 px-6 overflow-hidden"
    >
      <div className="absolute inset-0 bg-background/90 backdrop-blur-md" />

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12 md:mb-16 text-center"
        >
          <span className="inline-block mb-5 text-sky-600 dark:text-sky-400 tracking-[0.15em] uppercase text-xs font-semibold">
            My Journey
          </span>
          <h2
            className="text-stone-900 dark:text-stone-50 leading-[1.1]"
            style={{ fontSize: 'clamp(2.25rem, 5.5vw, 3.5rem)' }}
          >
            The path so far
          </h2>
        </motion.div>

        {/* Timeline wrapper */}
        <div ref={timelineRef} className="relative">
          {/* Line drawn through the year badges as you scroll */}
          <TimelineLine containerRef={timelineRef} reduceMotion={shouldReduceMotion} />

          {/* Experience cards */}
          <div className="space-y-24 md:space-y-32 relative">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              const colors = getColorClasses(exp.color);

              return (
                <motion.div
                  key={index}
                  data-timeline-card
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: 0,
                    ease: 'easeOut'
                  }}
                  className={`relative ${
                    isEven ? 'lg:mr-auto lg:pr-24' : 'lg:ml-auto lg:pl-24'
                  } lg:w-1/2`}
                >
                  <div className="relative group">
                    {/* Year badge - desktop */}
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      viewport={{ once: true }}
                      transition={{ 
                        duration: 0.5, 
                        delay: 0.2, 
                        type: 'spring',
                        stiffness: 200,
                        damping: 15
                      }}
                      data-timeline-badge
                      className={`absolute ${
                        isEven ? '-right-32 lg:right-auto lg:-left-32' : '-right-32'
                      } top-8 hidden lg:block z-10`}
                    >
                      <div
                        className={`w-20 h-20 rounded-full bg-gradient-to-br ${colors.gradient} shadow-xl flex items-center justify-center ${exp.year === '∞' ? 'animate-pulse' : ''}`}
                      >
                        <span className="text-white text-sm font-medium text-center px-1">
                          {exp.year}
                        </span>
                      </div>
                      {/* Connecting dot */}
                      <div
                        className={`absolute top-1/2 ${
                          isEven ? '-right-8' : '-left-8'
                        } w-4 h-4 rounded-full ${colors.bg} -translate-y-1/2`}
                      />
                    </motion.div>

                    {/* Mobile year badge */}
                    <div className="lg:hidden mb-4">
                      <span
                        className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${colors.gradient} text-white text-sm ${exp.year === '∞' ? 'animate-pulse' : ''}`}
                      >
                        {exp.year}
                      </span>
                    </div>

                    {/* Content card */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      whileHover={{ scale: 1.01, y: -6 }}
                      className={`relative bg-white/75 dark:bg-stone-900/75 backdrop-blur-md p-6 lg:p-8 rounded-2xl border ${colors.border} shadow-md group-hover:shadow-xl group-hover:border-opacity-50 transition-all duration-300`}
                    >
                      {/* subtle gradient overlay on hover */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${colors.gradient} opacity-0 group-hover:opacity-5 rounded-[2rem] transition-opacity duration-500`}
                      />

                      <div className="relative">
                        <h3
                          className="mb-1.5 text-stone-900 dark:text-stone-50 font-bold"
                          style={{ fontSize: '1.5rem' }}
                        >
                          {exp.role}
                        </h3>
                        <p
                          className={`${colors.text} mb-0.5 font-semibold`}
                          style={{ fontSize: '1rem' }}
                        >
                          {exp.company}
                        </p>
                        {'period' in exp && (
                          <p className="text-stone-500 dark:text-stone-400 text-xs mb-5">
                            {exp.period}
                          </p>
                        )}
                        {!('period' in exp) && <div className="mb-5" />}
                        
                        {/* Main description */}
                        <p className="text-stone-700 dark:text-stone-300 leading-relaxed mb-5 text-base font-medium">
                          {exp.description}
                        </p>

                        {/* Highlights */}
                        {exp.highlights && exp.highlights.length > 0 && (
                          <div className="space-y-3 mb-5">
                            {exp.highlights.map((highlight, idx) => (
                              <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: 0.3 + idx * 0.08 }}
                                className="flex gap-2.5"
                              >
                                <div className={`flex-shrink-0 w-1 rounded-full bg-gradient-to-b ${colors.gradient} mt-1.5`} />
                                <p className="text-stone-700 dark:text-stone-300 leading-relaxed text-sm">
                                  {highlight}
                                </p>
                              </motion.div>
                            ))}
                          </div>
                        )}

                        {/* Tech Stack */}
                        {exp.techStack && exp.techStack.length > 0 && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: 0.5 }}
                            className="mt-5 pt-5 border-t border-stone-200/60 dark:border-stone-700/60"
                          >
                            <div className="flex items-center gap-2 mb-3">
                              <Code className={`w-3.5 h-3.5 ${colors.text}`} />
                              <span className={`text-xs font-semibold ${colors.text} uppercase tracking-wider`}>
                                Tech Stack
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {exp.techStack.map((tech, idx) => (
                                <motion.span
                                  key={tech}
                                  initial={{ opacity: 0, scale: 0.8 }}
                                  whileInView={{ opacity: 1, scale: 1 }}
                                  viewport={{ once: true }}
                                  transition={{ duration: 0.3, delay: 0.55 + idx * 0.04 }}
                                  whileHover={{ scale: 1.05, y: -1 }}
                                  className={`px-2.5 py-1 text-xs font-medium rounded-full bg-gradient-to-r ${colors.gradient} text-white shadow-sm hover:shadow-md transition-all`}
                                >
                                  {tech}
                                </motion.span>
                              ))}
                            </div>
                          </motion.div>
                        )}

                        {/* Decorative accent bar */}
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: 64 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.6, delay: 0.4 }}
                          className={`h-0.5 bg-gradient-to-r ${colors.gradient} mt-5 rounded-full`}
                        />
                      </div>
                    </motion.div>

                    {/* Floating background shape - disabled on mobile/reduced motion */}
                    {!shouldReduceMotion && (
                      <motion.div
                        animate={{
                          rotate: [0, 360],
                          scale: [1, 1.2, 1],
                        }}
                        transition={{
                          duration: 20,
                          repeat: Infinity,
                          ease: 'linear',
                        }}
                        className={`absolute -z-10 ${
                          isEven ? 'right-0' : 'left-0'
                        } top-0 w-48 h-48 bg-gradient-to-br ${colors.gradient} opacity-5 blur-3xl rounded-full`}
                      />
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Resume CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 text-center"
        >
          <motion.a
            href={assetPath('/hero/Pedro-Carmona-CV.pdf')}
            download="Pedro-Carmona-CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-block px-10 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-500 dark:via-purple-500 dark:to-pink-500 text-white rounded-full shadow-lg hover:shadow-xl hover:shadow-purple-500/25 transition-all duration-300 text-base font-semibold"
          >
            Download Full Resume
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

