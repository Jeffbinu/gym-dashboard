import React, { useEffect, useState } from 'react';
import {
  ArrowRight, Activity, Users, TrendingUp, CheckCircle,
  Zap, Shield, BarChart3, ArrowUpRight, Bell, Dumbbell,
  CreditCard, UserPlus
} from 'lucide-react';

interface LandingHeroProps {
  heroRef: React.RefObject<HTMLDivElement | null>;
  mousePos: { x: number; y: number };
  handleMouseMove: (e: React.MouseEvent) => void;
  currentUser: { name: string; email: string } | null;
  handleCtaClick: () => void;
  scrollToSection: (id: string) => void;
}

/* ── Animated counter ── */
function useCounter(target: number, duration: number = 1800, start: boolean = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const p = Math.min((ts - startTime) / duration, 1);
      setCount(Math.floor((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

/* ── Typing headline ── */
function useTypingText(words: string[], speed = 80, pause = 2000) {
  const [display, setDisplay] = useState('');
  const [wi, setWi] = useState(0);
  const [ci, setCi] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = words[wi];
    if (!del && ci < word.length) { const t = setTimeout(() => setCi(c => c + 1), speed); return () => clearTimeout(t); }
    if (!del && ci === word.length) { const t = setTimeout(() => setDel(true), pause); return () => clearTimeout(t); }
    if (del && ci > 0) { const t = setTimeout(() => setCi(c => c - 1), speed / 2); return () => clearTimeout(t); }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (del && ci === 0) { setDel(false); setWi(i => (i + 1) % words.length); }
  }, [ci, del, wi, words, speed, pause]);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setDisplay(words[wi].slice(0, ci)), [ci, wi, words]);
  return display;
}

/* ── SVG Donut ring ── */
function DonutRing({ pct, color, size = 80, stroke = 8 }: { pct: number; color: string; size?: number; stroke?: number }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const [animated, setAnimated] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimated(true), 700); return () => clearTimeout(t); }, []);
  const offset = animated ? circ - (pct / 100) * circ : circ;
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={stroke} />
      <circle
        cx={size / 2} cy={size / 2} r={r} fill="none"
        stroke={color} strokeWidth={stroke}
        strokeDasharray={circ} strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 1.4s cubic-bezier(0.16,1,0.3,1)' }}
      />
    </svg>
  );
}

/* ── Animated progress bar ── */
function CapacityBar({ name, pct, color }: { name: string; pct: number; color: string }) {
  const [go, setGo] = useState(false);
  useEffect(() => { const t = setTimeout(() => setGo(true), 800); return () => clearTimeout(t); }, []);
  return (
    <div className="hd-cap-row">
      <div className="hd-cap-meta">
        <span className="hd-cap-name">{name}</span>
        <span className="hd-cap-pct" style={{ color }}>{pct}%</span>
      </div>
      <div className="hd-cap-track">
        <div className="hd-cap-fill" style={{ width: go ? `${pct}%` : '0%', background: color }} />
      </div>
    </div>
  );
}

/* ── Scrolling member event ticker ── */
const EVENTS = [
  { icon: <UserPlus size={11} />, text: 'Ananya S. joined · Platinum', time: '2s ago', color: 'var(--accent-violet)' },
  { icon: <CreditCard size={11} />, text: 'Plan renewed · ₹3,499', time: '14s ago', color: 'var(--accent-emerald)' },
  { icon: <Dumbbell size={11} />, text: 'HSR branch at 91% capacity', time: '28s ago', color: 'var(--accent-coral)' },
  { icon: <UserPlus size={11} />, text: 'Rohit M. joined · Silver', time: '45s ago', color: 'var(--accent-cyan)' },
  { icon: <CreditCard size={11} />, text: 'Plan renewed · ₹1,999', time: '1m ago', color: 'var(--accent-emerald)' },
];

function LiveTicker() {
  const [idx, setIdx] = useState(0);
  const [fade, setFade] = useState(true);
  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => { setIdx(i => (i + 1) % EVENTS.length); setFade(true); }, 350);
    }, 2800);
    return () => clearInterval(interval);
  }, []);
  const ev = EVENTS[idx];
  return (
    <div className="hd-ticker" style={{ opacity: fade ? 1 : 0, transition: 'opacity 0.35s ease' }}>
      <span className="hd-ticker-icon" style={{ color: ev.color }}>{ev.icon}</span>
      <span className="hd-ticker-text">{ev.text}</span>
      <span className="hd-ticker-time">{ev.time}</span>
    </div>
  );
}

export default function LandingHero({
  heroRef, mousePos, handleMouseMove, currentUser, handleCtaClick, scrollToSection
}: LandingHeroProps) {
  const [vis, setVis] = useState(false);
  const [cStart, setCStart] = useState(false);

  const members = useCounter(1248, 1600, cStart);
  const revenue = useCounter(94, 1200, cStart);
  const checkins = useCounter(342, 1000, cStart);

  const typed = useTypingText(['Gym Empires.', 'Fitness Chains.', 'Wellness Brands.'], 75, 2000);

  useEffect(() => {
    const t = setTimeout(() => { setVis(true); setTimeout(() => setCStart(true), 700); }, 120);
    return () => clearTimeout(t);
  }, []);

  const rotX = 4 + mousePos.y * 0.06;
  const rotY = -6 + mousePos.x * 0.06;

  return (
    <header className="landing-hero" ref={heroRef} onMouseMove={handleMouseMove}>
      <div className="mesh-glow-bg" />
      <div className="hero-grid-lines" />

      {/* Ambient orbs */}
      <div className="hero-orb hero-orb-1" style={{ transform: `translate(${mousePos.x * -2}px, ${mousePos.y * -2}px)` }} />
      <div className="hero-orb hero-orb-2" style={{ transform: `translate(${mousePos.x * 1.5}px, ${mousePos.y * 1.5}px)` }} />
      <div className="hero-orb hero-orb-3" style={{ transform: `translate(${mousePos.x * -1}px, ${mousePos.y}px)` }} />

      <div className="hero-content-grid">

        {/* ── LEFT ── */}
        <div className={`hero-left hero-left-stagger ${vis ? 'hero-entered' : ''}`}>
          <div className="hero-badge hero-anim-item" style={{ animationDelay: '0ms' }}>
            <Zap size={11} fill="var(--accent-coral)" />
            <span>Gym Management Platform</span>
          </div>

          <h1 className="hero-title hero-anim-item" style={{ animationDelay: '120ms' }}>
            <span className="hero-gradient-text">The Digital Spine of</span><br />
            <span className="hero-primary-text">
              {typed}<span className="hero-cursor" />
            </span>
          </h1>

          <p className="hero-subtitle hero-anim-item" style={{ animationDelay: '240ms' }}>
            GymOwner.in is the all-in-one operating system for fitness businesses. Manage branches,
            members, plans, and staff — from a single intelligent dashboard.
          </p>

          <div className="hero-trust-row hero-anim-item" style={{ animationDelay: '360ms' }}>
            {[
              { icon: <CheckCircle size={13} />, text: 'Live capacity tracking' },
              { icon: <Shield size={13} />, text: 'Secure & reliable' },
              { icon: <BarChart3 size={13} />, text: 'Real-time analytics' },
            ].map(({ icon, text }) => (
              <span key={text} className="hero-trust-item">{icon}{text}</span>
            ))}
          </div>

          <div className="hero-cta-group hero-anim-item" style={{ animationDelay: '480ms' }}>
            <button className="btn btn-primary btn-large hero-cta-primary" onClick={handleCtaClick}>
              <span>{currentUser ? 'Enter Dashboard' : 'Get Started Free'}</span>
              <ArrowRight size={16} />
            </button>
            <button className="btn btn-secondary" style={{ padding: '0.95rem 1.75rem', fontSize: '0.95rem' }} onClick={() => scrollToSection('features')}>
              <span>See Features</span>
            </button>
          </div>
        </div>

        {/* ── RIGHT — Premium Dashboard Panel ── */}
        <div className={`hero-right ${vis ? 'hero-right-entered' : ''}`}>
          <div className="hd-scene" style={{ transform: `perspective(1400px) rotateX(${rotX}deg) rotateY(${rotY}deg)` }}>

            {/* Glow halo behind the card */}
            <div className="hd-glow-halo" />

            {/* ── MAIN CARD ── */}
            <div className="hd-card">

              {/* Rainbow top border line */}
              <div className="hd-card-topline" />

              {/* Chrome bar */}
              <div className="hd-chrome">
                <div className="hd-dots">
                  <span style={{ background: '#ef4444' }} />
                  <span style={{ background: '#f59e0b' }} />
                  <span style={{ background: '#10b981' }} />
                </div>
                <span className="hd-url">dashboard.gymowner.in</span>
                <div className="hd-live-badge"><span className="hd-live-dot" />Live</div>
              </div>

              {/* Header row */}
              <div className="hd-header-row">
                <div>
                  <div className="hd-header-label">Overview · Today</div>
                  <div className="hd-header-title">GymOwner Dashboard</div>
                </div>
                <div className="hd-notif-btn">
                  <Bell size={13} />
                  <span className="hd-notif-badge">3</span>
                </div>
              </div>

              {/* ── Stats row ── */}
              <div className="hd-stats-row">
                {[
                  { icon: <Users size={13} />, val: members.toLocaleString(), lbl: 'Members', trend: '+12%', color: 'var(--accent-coral)', bg: 'rgba(240,126,92,0.1)' },
                  { icon: <TrendingUp size={13} />, val: `${revenue}%`, lbl: 'Growth', trend: '+8%', color: 'var(--accent-violet)', bg: 'rgba(220,174,29,0.1)' },
                  { icon: <Activity size={13} />, val: checkins, lbl: 'Check-ins/hr', trend: '+5%', color: 'var(--accent-cyan)', bg: 'rgba(6,182,212,0.1)' },
                ].map(({ icon, val, lbl, trend, color, bg }) => (
                  <div key={lbl} className="hd-stat-card">
                    <div className="hd-stat-icon" style={{ background: bg, color }}>{icon}</div>
                    <div className="hd-stat-val">{val}</div>
                    <div className="hd-stat-lbl">{lbl}</div>
                    <div className="hd-stat-trend" style={{ color }}>
                      <ArrowUpRight size={10} />{trend}
                    </div>
                  </div>
                ))}
              </div>

              {/* ── Bottom split: Donut + Capacity ── */}
              <div className="hd-bottom-split">

                {/* Left: Donut occupancy */}
                <div className="hd-donut-col">
                  <div className="hd-donut-label">Avg Occupancy</div>
                  <div className="hd-donut-wrap">
                    <DonutRing pct={74} color="var(--accent-coral)" size={88} stroke={8} />
                    <div className="hd-donut-center">
                      <span className="hd-donut-pct">74%</span>
                      <span className="hd-donut-sub">Live</span>
                    </div>
                  </div>
                  {/* Donut legend */}
                  <div className="hd-donut-legend">
                    <span className="hd-legend-dot" style={{ background: 'var(--accent-coral)' }} />
                    <span className="hd-legend-txt">Occupied</span>
                    <span className="hd-legend-dot" style={{ background: 'rgba(255,255,255,0.08)' }} />
                    <span className="hd-legend-txt">Free</span>
                  </div>
                </div>

                {/* Right: Branch capacity bars */}
                <div className="hd-cap-col">
                  <div className="hd-cap-title">Branch Capacity</div>
                  <CapacityBar name="Koramangala" pct={82} color="var(--accent-coral)" />
                  <CapacityBar name="Indiranagar" pct={67} color="var(--accent-violet)" />
                  <CapacityBar name="HSR Layout" pct={91} color="var(--accent-cyan)" />
                  <CapacityBar name="Whitefield" pct={54} color="var(--accent-emerald)" />
                </div>
              </div>

              {/* ── Live event ticker ── */}
              <div className="hd-ticker-wrap">
                <div className="hd-ticker-label">
                  <span className="hd-live-dot" style={{ width: '5px', height: '5px' }} />
                  Activity Feed
                </div>
                <LiveTicker />
              </div>
            </div>

            {/* ── Floating pill — top right ── */}
            <div className="hd-float-pill hd-float-tr" style={{ animationDelay: '1s' }}>
              <div className="hd-float-pill-icon" style={{ background: 'rgba(16,185,129,0.15)', color: 'var(--accent-emerald)' }}>
                <CheckCircle size={13} />
              </div>
              <div>
                <div className="hd-float-pill-val">Premium Tier</div>
                <div className="hd-float-pill-lbl">Plan activated</div>
              </div>
            </div>

            {/* ── Floating pill — bottom left ── */}
            <div className="hd-float-pill hd-float-bl" style={{ animationDelay: '1.3s' }}>
              <div className="hd-float-pill-icon" style={{ background: 'rgba(240,126,92,0.15)', color: 'var(--accent-coral)' }}>
                <Dumbbell size={13} />
              </div>
              <div>
                <div className="hd-float-pill-val">1,248 members</div>
                <div className="hd-float-pill-lbl">Across all branches</div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className={`hero-scroll-hint ${vis ? 'hero-scroll-hint-visible' : ''}`}>
        <div className="hero-scroll-mouse"><div className="hero-scroll-wheel" /></div>
        <span>Scroll to explore</span>
      </div>
    </header>
  );
}
