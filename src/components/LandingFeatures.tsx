import React, { useEffect, useRef, useState } from 'react';
import {
  GitBranch, Award, UserCog, Activity, BarChart3,
  Users, CheckCircle, ArrowRight
} from 'lucide-react';

const FEATURES = [
  {
    id: 'branches',
    number: '01',
    title: 'Multi-Branch Management',
    headline: 'Run every location from one dashboard.',
    description:
      'Add unlimited gym branches, assign dedicated managers, and monitor real-time capacity across all locations — without switching between tools.',
    bullets: [
      'Live capacity tracking per branch',
      'Dedicated manager accounts per location',
      'Automated overcapacity alerts',
    ],
    icon: GitBranch,
    color: 'var(--accent-coral)',
    glow: 'rgba(240,126,92,0.15)',
  },
  {
    id: 'memberships',
    number: '02',
    title: 'Membership Plan Builder',
    headline: 'Design plans that sell themselves.',
    description:
      'Create Silver, Gold, and Platinum tiers with custom pricing, access rules, and billing cycles. Publish a checkout page your members can use instantly.',
    bullets: [
      'Monthly, quarterly & yearly billing',
      'Per-branch or all-access controls',
      'Shareable client checkout embed',
    ],
    icon: Award,
    color: 'var(--accent-violet)',
    glow: 'rgba(220,174,29,0.15)',
  },
  {
    id: 'staff',
    number: '03',
    title: 'Staff & Role Control',
    headline: 'The right people, in the right place.',
    description:
      'Add trainers, managers, and front-desk staff. Scope their access to specific branches and roles, so each person only sees what they need to.',
    bullets: [
      'Branch-scoped staff accounts',
      'Role-level permission control',
      'Staff activity audit trail',
    ],
    icon: UserCog,
    color: 'var(--accent-emerald)',
    glow: 'rgba(16,185,129,0.15)',
  },
  {
    id: 'members',
    number: '04',
    title: 'Member Management',
    headline: 'Know every member, inside and out.',
    description:
      'Maintain complete member profiles — active plans, assigned branches, check-in history, and contact details — all in one searchable directory.',
    bullets: [
      'Full member profile & history',
      'Plan assignment & renewals',
      'Branch-level member lists',
    ],
    icon: Users,
    color: 'var(--accent-cyan)',
    glow: 'rgba(6,182,212,0.15)',
  },
  {
    id: 'analytics',
    number: '05',
    title: 'Revenue & Analytics',
    headline: 'See the full picture, act faster.',
    description:
      'Track revenue, renewals, and member growth across every branch. Drill down by location, plan type, or time period to make confident decisions.',
    bullets: [
      'Branch-level revenue breakdown',
      'Renewal rate and churn tracking',
      'Month-on-month growth view',
    ],
    icon: BarChart3,
    color: '#a78bfa',
    glow: 'rgba(167,139,250,0.15)',
  },
  {
    id: 'realtime',
    number: '06',
    title: 'Live Activity Feed',
    headline: 'Nothing happens without you knowing.',
    description:
      'Get a real-time stream of everything happening across your network — new members, plan renewals, and capacity alerts — the moment they occur.',
    bullets: [
      'Live event stream across branches',
      'Instant capacity notifications',
      'Member join & renewal alerts',
    ],
    icon: Activity,
    color: 'var(--accent-coral)',
    glow: 'rgba(240,126,92,0.15)',
  },
];

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

const INTERVAL_MS = 4500;

export default function LandingFeatures() {
  const [active, setActive] = useState(0);
  const [animKey, setAnimKey] = useState(0); // key to re-trigger panel animation
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const { ref: sectionRef, inView } = useInView(0.08);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number>(0);

  const f = FEATURES[active];
  const Icon = f.icon;

  function switchTo(idx: number, manual = false) {
    if (idx === active && !manual) return;
    if (manual) setPaused(false);
    setProgress(0);
    // eslint-disable-next-line react-hooks/purity
    startRef.current = performance.now();
    setAnimKey(k => k + 1);
    setActive(idx);
  }

  // RAF-based progress tick
  useEffect(() => {
    if (paused || !inView) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }
    const tick = (now: number) => {
      const elapsed = now - startRef.current;
      const pct = Math.min((elapsed / INTERVAL_MS) * 100, 100);
      setProgress(pct);
      if (pct < 100) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setActive(prev => {
          const next = (prev + 1) % FEATURES.length;
          setProgress(0);
          setAnimKey(k => k + 1);
          startRef.current = performance.now();
          return next;
        });
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    startRef.current = performance.now();
    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [paused, inView, active]);

  return (
    <section id="features" className="ft-section">
      {/* Header */}
      <div ref={sectionRef} className={`ft-header ${inView ? 'ft-header-in' : ''}`}>
        <div className="hero-badge" style={{ margin: '0 auto 1.1rem' }}>
          <span>Platform Features</span>
        </div>
        <h2 className="ft-title">
          Built for gym owners <br />
          <span className="ft-title-accent">who mean business.</span>
        </h2>
        <p className="ft-subtitle">
          Everything you need to run a modern fitness franchise — from branch operations
          to member management — in one focused platform.
        </p>
      </div>

      {/* Explorer */}
      <div
        className={`ft-explorer ${inView ? 'ft-explorer-in' : ''}`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => { setPaused(false); startRef.current = performance.now(); }}
      >
        {/* Left: tab list */}
        <div className="ft-list">
          {FEATURES.map((feat, i) => {
            const FIcon = feat.icon;
            const isActive = i === active;
            return (
              <button
                key={feat.id}
                className={`ft-list-item ${isActive ? 'ft-list-item-active' : ''}`}
                onClick={() => switchTo(i, true)}
                style={{ '--item-color': feat.color } as React.CSSProperties}
              >
                {/* Left accent bar */}
                <div className="ft-item-line" />

                {/* Progress fill */}
                {isActive && (
                  <div
                    className="ft-item-progress"
                    style={{ width: `${progress}%`, background: feat.color }}
                  />
                )}

                <div className="ft-item-icon" style={{
                  background: isActive ? feat.glow : 'rgba(255,255,255,0.03)',
                  color: isActive ? feat.color : 'var(--text-muted)',
                  borderColor: isActive ? `${feat.color}35` : 'rgba(255,255,255,0.06)',
                }}>
                  <FIcon size={15} />
                </div>

                <div className="ft-item-text">
                  <span className="ft-item-num">{feat.number}</span>
                  <span className="ft-item-name">{feat.title}</span>
                </div>

                {isActive && <ArrowRight size={12} className="ft-item-arrow" style={{ color: feat.color }} />}
              </button>
            );
          })}

          <div className={`ft-auto-label ${paused ? 'ft-auto-paused' : ''}`}>
            {paused ? 'Paused' : 'Auto-advancing'}
          </div>
        </div>

        {/* Right: content panel — key re-mount triggers CSS entry animation */}
        <div
          key={animKey}
          className="ft-panel"
          style={{ '--panel-color': f.color, '--panel-glow': f.glow } as React.CSSProperties}
        >
          {/* Ambient glow blob behind panel */}
          <div className="ft-panel-blob" />

          {/* Decorative grid */}
          <div className="ft-panel-grid" />

          {/* ── Icon block ── inline at top, not absolutely positioned */}
          <div className="ft-panel-icon-row">
            <div className="ft-panel-icon-box" style={{
              background: f.glow,
              color: f.color,
              boxShadow: `0 0 28px ${f.glow}`,
              border: `1px solid ${f.color}30`,
            }}>
              <Icon size={28} strokeWidth={1.6} />
            </div>
            <div className="ft-panel-num">{f.number}</div>
          </div>

          {/* Content */}
          <h3 className="ft-panel-headline">{f.headline}</h3>
          <p className="ft-panel-desc">{f.description}</p>

          <ul className="ft-panel-bullets">
            {f.bullets.map((b, i) => (
              <li key={i} className="ft-panel-bullet" style={{ animationDelay: `${0.12 + i * 0.08}s` }}>
                <CheckCircle size={14} style={{ color: f.color, flexShrink: 0, marginTop: '1px' }} />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
