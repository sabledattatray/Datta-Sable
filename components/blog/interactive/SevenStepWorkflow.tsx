'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Code2,
  Compass,
  LifeBuoy,
  Map,
  Pause,
  PenTool,
  Play,
  Rocket,
  ShieldCheck,
} from 'lucide-react';

const WORKFLOW_STEPS = [
  {
    num: '01',
    title: 'Discover',
    icon: Compass,
    summary: 'Understand your business goals, bottlenecks, and audience.',
    deliverable: 'Workflow & requirements brief',
    detail:
      'We align on your business model, customer journey, operational bottlenecks, and what success looks like for your website or application.',
  },
  {
    num: '02',
    title: 'Plan',
    icon: Map,
    summary: 'Define clear scope, recommended stack, milestones, and pricing.',
    deliverable: 'Written scope & cost estimate',
    detail:
      'You receive a clear breakdown of pages, integrations, architecture recommendations, delivery milestones, and transparent pricing before any build starts.',
  },
  {
    num: '03',
    title: 'Design',
    icon: PenTool,
    summary: 'Structure clean, accessible layouts focused on customer clarity.',
    deliverable: 'Responsive UI & content flow',
    detail:
      'Information hierarchy, mobile-first layouts, and conversion paths are structured so visitors immediately understand your offer and take action.',
  },
  {
    num: '04',
    title: 'Develop',
    icon: Code2,
    summary: 'Build fast, maintainable frontend, API, and database layers.',
    deliverable: 'Production codebase & integrations',
    detail:
      'Iterative engineering with Next.js, React, TypeScript, PostgreSQL, and automated workflows—built cleanly so future features scale without friction.',
  },
  {
    num: '05',
    title: 'Test',
    icon: ShieldCheck,
    summary: 'Verify mobile responsiveness, form flows, and performance.',
    deliverable: 'Cross-device QA checklist',
    detail:
      'Every form, navigation state, metadata tag, and viewport from 320px mobile to desktop is verified before production release.',
  },
  {
    num: '06',
    title: 'Launch',
    icon: Rocket,
    summary: 'Deploy cleanly on your domain with HTTPS and SEO metadata.',
    deliverable: 'Live production deployment',
    detail:
      'Smooth production launch on your hosting environment with SSL, structured metadata, sitemap configuration, and analytics readiness.',
  },
  {
    num: '07',
    title: 'Support',
    icon: LifeBuoy,
    summary: 'Walkthrough handover, documentation, and optional maintenance.',
    deliverable: 'Handover guide & ongoing care',
    detail:
      'Complete walkthrough of your platform and admin tools, documentation for your team, and optional ongoing maintenance or feature expansion.',
  },
];

export default function SevenStepWorkflow() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!playing || prefersReducedMotion) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % WORKFLOW_STEPS.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [playing, prefersReducedMotion]);

  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setPlaying(false);
      setActive((prev) => (prev + 1) % WORKFLOW_STEPS.length);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setPlaying(false);
      setActive((prev) => (prev - 1 + WORKFLOW_STEPS.length) % WORKFLOW_STEPS.length);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPlaying(false);
      setActive(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPlaying(false);
      setActive(WORKFLOW_STEPS.length - 1);
    }
  }

  const current = WORKFLOW_STEPS[active];
  const CurrentIcon = current.icon;
  const progressPct = (active / (WORKFLOW_STEPS.length - 1)) * 100;

  return (
    <div
      style={{
        margin: '1.75rem 0',
        padding: '1.5rem',
        borderRadius: 16,
        border: '1px solid var(--border)',
        background: 'var(--surface)',
        color: 'var(--text)',
      }}
      role="region"
      aria-label="Seven-Step Development Process"
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          marginBottom: '1.5rem',
        }}
      >
        <div>
          <span
            style={{
              display: 'inline-block',
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
            }}
          >
            Delivery Workflow · Step {current.num} of 07
          </span>
          <div style={{ fontSize: 13.5, color: 'var(--muted)', marginTop: 2 }}>
            Select any stage below to inspect deliverables
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '6px 12px',
            borderRadius: 8,
            border: '1px solid var(--border)',
            background: 'var(--surface2)',
            color: 'var(--text)',
            fontSize: 12,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          {playing ? <Pause size={13} /> : <Play size={13} />}
          {playing ? 'Pause flow' : 'Auto-play'}
        </button>
      </div>

      {/* Connected Pipeline Rail */}
      <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
        {/* Background track (desktop) */}
        <div
          aria-hidden="true"
          className="hidden md:block"
          style={{
            position: 'absolute',
            top: 22,
            left: '7%',
            right: '7%',
            height: 2,
            background: 'var(--border)',
            zIndex: 0,
          }}
        >
          <motion.div
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.45, ease: 'easeInOut' }}
            style={{
              height: '100%',
              background: 'var(--accent)',
            }}
          />
        </div>

        <div
          onKeyDown={handleKeyDown}
          role="tablist"
          aria-label="Development workflow stages"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(92px, 1fr))',
            gap: 10,
            position: 'relative',
            zIndex: 1,
          }}
        >
          {WORKFLOW_STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isActive = idx === active;
            const isPast = idx < active;
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => {
                  setActive(idx);
                  setPlaying(false);
                }}
                aria-pressed={isActive}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  gap: 8,
                  padding: '8px 6px',
                  borderRadius: 12,
                  border: isActive ? '1px solid var(--accent)' : '1px solid transparent',
                  background: isActive ? 'var(--surface2)' : 'transparent',
                  cursor: 'pointer',
                  transition: 'border-color 0.2s ease, background 0.2s ease',
                }}
              >
                <motion.div
                  animate={{
                    scale: isActive ? 1.08 : 1,
                  }}
                  transition={{ duration: 0.25 }}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    display: 'grid',
                    placeItems: 'center',
                    border: `1.5px solid ${isActive || isPast ? 'var(--accent)' : 'var(--border)'}`,
                    background: isActive ? 'var(--accent)' : 'var(--surface2)',
                    color: isActive
                      ? 'var(--btn-primary-text, #050508)'
                      : isPast
                        ? 'var(--accent)'
                        : 'var(--muted)',
                    position: 'relative',
                  }}
                >
                  <Icon size={17} strokeWidth={2} />
                </motion.div>
                <div>
                  <div
                    style={{
                      fontSize: 10.5,
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                      color: isActive ? 'var(--accent)' : 'var(--muted)',
                    }}
                  >
                    {step.num}
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: isActive ? 700 : 600,
                      color: 'var(--text)',
                    }}
                  >
                    {step.title}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Animated Active Stage Detail Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.num}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: 'easeOut' }}
          style={{
            padding: '1.25rem',
            borderRadius: 12,
            border: '1px solid var(--border)',
            background: 'var(--surface2)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          <div style={{ flex: '1 1 320px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
              <span
                style={{
                  display: 'inline-grid',
                  placeItems: 'center',
                  width: 28,
                  height: 28,
                  borderRadius: 8,
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  color: 'var(--accent)',
                }}
              >
                <CurrentIcon size={15} />
              </span>
              <strong style={{ fontSize: 17, color: 'var(--text)' }}>
                {current.num} · {current.title}
              </strong>
            </div>
            <p style={{ margin: '0 0 6px 0', fontSize: 14.5, fontWeight: 500, color: 'var(--text)' }}>
              {current.summary}
            </p>
            <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, color: 'var(--muted)' }}>
              {current.detail}
            </p>
          </div>

          <div
            style={{
              padding: '0.75rem 1rem',
              borderRadius: 10,
              border: '1px solid var(--border)',
              background: 'var(--surface)',
              minWidth: 200,
            }}
          >
            <div
              style={{
                fontSize: 10.5,
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--muted)',
                marginBottom: 4,
              }}
            >
              Key Deliverable
            </div>
            <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--accent)' }}>
              {current.deliverable}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
