'use client';

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import {
  FiArrowUp,
  FiArrowUpRight,
  FiAtSign,
  FiCheck,
  FiClock,
  FiCopy,
  FiMapPin,
  FiPhone,
  FiSend,
} from 'react-icons/fi';
import { FOOTER_GROUPS, PROFILE } from '@/data/portfolio';
import { scrollToChapter } from '@/motion/motionConfig';
import Magnetic from '@/motion/Magnetic';
import RollingText from '@/motion/RollingText';
import EditorialReveal from '@/components/motion/EditorialReveal';
import styles from './ContactSection.module.scss';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const FooterClock = React.memo(function FooterClock() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        setTime(
          new Intl.DateTimeFormat('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
            timeZone: 'Asia/Kolkata',
          }).format(new Date())
        );
      } catch {
        setTime('--:--');
      }
    };
    update();
    const id = window.setInterval(update, 30000);
    return () => window.clearInterval(id);
  }, []);

  return <span suppressHydrationWarning>{time || '--:--'} IST</span>;
});

export default React.memo(function ContactSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const sigRef = useRef<HTMLDivElement | null>(null);

  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '', hp_company: '' });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: 'idle' | 'success' | 'error';
    message: string;
    unconfigured?: boolean;
  }>({ type: 'idle', message: '' });

  useEffect(() => {
    const el = sectionRef.current;
    const sig = sigRef.current;
    if (!el || !sig || typeof window === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        sig,
        { yPercent: 28, opacity: 0.3 },
        {
          yPercent: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sig,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 0.6,
          },
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  const handleCopy = () => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((c) => ({ ...c, [name]: value }));
    if (status.type !== 'idle') setStatus({ type: 'idle', message: '' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus({
          type: 'error',
          message: data.error || 'Unable to send your message right now.',
          unconfigured: res.status === 503 || data.configured === false,
        });
        return;
      }
      setStatus({
        type: 'success',
        message: data.message || "Message sent. I'll reply soon.",
      });
      setForm({ name: '', email: '', message: '', hp_company: '' });
    } catch (err) {
      setStatus({
        type: 'error',
        message: err instanceof Error ? err.message : 'Unable to send your message right now.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoFallback = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${form.name || 'Visitor'}`
  )}&body=${encodeURIComponent(form.message)}`;

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={styles.contact}
      aria-labelledby="contact-heading"
    >
      <div className={styles.container}>
        <div className={styles.chapterRule}>
          <span>07 / CONTACT &amp; COLOPHON</span>
          <span className={styles.rule} aria-hidden="true" />
          <span>AVAILABLE 2026–27</span>
        </div>

        <div className={styles.headingBlock}>
          <EditorialReveal>
            <h2 id="contact-heading" className={styles.headline}>
              <span className={styles.sans}>Have an idea?</span>
              <em className={styles.serif}>Let&apos;s make it real.</em>
            </h2>
          </EditorialReveal>
          <EditorialReveal delay={0.08} y={20}>
            <p className={styles.intro}>
              Open to full-time roles, engineering collaborations, and conversations around AI systems and resilient web platforms.
            </p>
          </EditorialReveal>

          <div className={styles.ctaRow}>
            <Magnetic>
              <a
                href={`mailto:${PROFILE.email}`}
                className={styles.ctaPrimary}
                data-cursor="arrow"
              >
                <RollingText>Start a conversation</RollingText>
                <FiArrowUpRight aria-hidden="true" />
              </a>
            </Magnetic>
            <Magnetic>
              <button
                type="button"
                onClick={handleCopy}
                className={styles.ctaSecondary}
                data-cursor="copy"
              >
                {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
                <RollingText>{copied ? 'Email copied!' : PROFILE.email}</RollingText>
              </button>
            </Magnetic>
          </div>
        </div>

        {/* Direct Info Tiles */}
        <div className={styles.tiles}>
          <div className={styles.tile}>
            <FiAtSign className={styles.tileIcon} aria-hidden="true" />
            <div>
              <small>Email</small>
              <strong>{PROFILE.email}</strong>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className={styles.copyMini}
              aria-label="Copy email address"
            >
              {copied ? <FiCheck /> : <FiCopy />}
            </button>
          </div>
          <a href={`tel:${PROFILE.phone}`} className={styles.tile} data-cursor="arrow">
            <FiPhone className={styles.tileIcon} aria-hidden="true" />
            <div>
              <small>Phone / WhatsApp</small>
              <strong>{PROFILE.phone}</strong>
            </div>
            <FiArrowUpRight className={styles.tileArrow} aria-hidden="true" />
          </a>
          <a
            href={PROFILE.maps}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.tile}
            data-cursor="arrow"
          >
            <FiMapPin className={styles.tileIcon} aria-hidden="true" />
            <div>
              <small>Based In</small>
              <strong>{PROFILE.location}</strong>
            </div>
            <FiArrowUpRight className={styles.tileArrow} aria-hidden="true" />
          </a>
          <div className={styles.tile}>
            <FiClock className={styles.tileIcon} aria-hidden="true" />
            <div>
              <small>Local Time</small>
              <strong>
                <FooterClock />
              </strong>
            </div>
          </div>
        </div>

        {/* Inquiry Form */}
        <div className={styles.formPanel}>
          <div className={styles.formIntro}>
            <span className={styles.eyebrow}>DIRECT INQUIRY</span>
            <h3>Tell me what you&apos;re building.</h3>
            <p>
              Share context, timeline, or role details. I usually respond within 24 hours.
            </p>
            <div className={styles.quickFacts}>
              <div className={styles.factRow}>
                <span>Response Time</span>
                <strong>Within 24 Hours</strong>
              </div>
              <div className={styles.factRow}>
                <span>Availability</span>
                <strong>Full-Time · Internships · Collabs</strong>
              </div>
              <div className={styles.factRow}>
                <span>Education</span>
                <strong>B.Tech CSE · Class of 2027</strong>
              </div>
            </div>
            <a
              href={PROFILE.resume}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.resumeBtn}
              data-cursor="arrow"
            >
              Download Résumé <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.fields}>
              <label className={styles.field}>
                <span>Your Name</span>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Jane Smith"
                  autoComplete="name"
                  minLength={2}
                  maxLength={100}
                  required
                />
              </label>

              <label className={styles.field}>
                <span>Email Address</span>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="jane@company.com"
                  autoComplete="email"
                  maxLength={150}
                  required
                />
              </label>

              <label className={`${styles.field} ${styles.full}`}>
                <span>Project Details</span>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your idea, role, or engineering challenge..."
                  minLength={10}
                  maxLength={3000}
                  rows={4}
                  required
                />
                <small>{form.message.length}/3000 (min 10)</small>
              </label>
            </div>

            <input
              type="text"
              name="hp_company"
              value={form.hp_company}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              className={styles.hp}
              aria-hidden="true"
            />

            <div className={styles.formFoot}>
              <div className={styles.statusWrap} role="status" aria-live="polite">
                {status.message && (
                  <p className={status.type === 'success' ? styles.ok : styles.err}>
                    {status.message}
                  </p>
                )}
                {status.unconfigured && (
                  <a href={mailtoFallback} className={styles.mailtoBtn}>
                    Open in Mail App <FiArrowUpRight aria-hidden="true" />
                  </a>
                )}
              </div>

              <button type="submit" disabled={submitting} className={styles.submitBtn}>
                <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                <FiSend aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>

        {/* Directory Links */}
        <div className={styles.directory}>
          {FOOTER_GROUPS.map((g) => (
            <div key={g.label} className={styles.dirCol}>
              <span className={styles.dirLabel}>{g.label}</span>
              <div className={styles.dirLinks}>
                {g.links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.dirLink}
                    data-cursor="arrow"
                  >
                    <RollingText italicHover>{l.label}</RollingText>
                    <FiArrowUpRight aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer Meta */}
        <footer className={styles.footerBar}>
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          <span>Architectural Editorial Monograph · Edition 2026</span>
          <button
            type="button"
            onClick={() => scrollToChapter('hero')}
            className={styles.topBtn}
          >
            <RollingText>Back to top</RollingText>
            <FiArrowUp aria-hidden="true" />
          </button>
        </footer>
      </div>

      {/* Giant Colophon Brand Signature */}
      <div className={styles.sigClip} aria-hidden="true">
        <div ref={sigRef} className={styles.signature}>
          <span>PRATYUSH</span>
          <em>Pandey.</em>
        </div>
      </div>
    </section>
  );
});
