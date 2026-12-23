'use client';

import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import {
  FiAlertCircle,
  FiArrowUp,
  FiArrowUpRight,
  FiAtSign,
  FiCheck,
  FiClock,
  FiCode,
  FiCopy,
  FiMapPin,
  FiPhone,
  FiSend,
} from 'react-icons/fi';
import { FOOTER_GROUPS, PROFILE } from '../../data/portfolioData';
import Magnetic from '../../common/Magnetic';
import RollingText from '../Motion/RollingText';
import styles from './ContactSection.module.scss';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const ContactLocalClock = React.memo(function ContactLocalClock() {
  const [localTime, setLocalTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      try {
        setLocalTime(
          new Intl.DateTimeFormat('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
            timeZone: 'Asia/Kolkata',
          }).format(new Date())
        );
      } catch (err) {
        setLocalTime('--:--');
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className={styles.liveClockBadge} suppressHydrationWarning>
      <span className={styles.liveClockDot} />
      {localTime || '--:--'} IST
    </span>
  );
});

const ContactSection = forwardRef(function ContactSection({ profile = PROFILE }, ref) {
  const sectionRef = useRef(null);
  useImperativeHandle(ref, () => sectionRef.current);

  const bridgeLeftRef = useRef(null);
  const bridgeRightRef = useRef(null);
  const bridgePillRef = useRef(null);
  const footerWordmarkRef = useRef(null);

  const [copyStatus, setCopyStatus] = useState('idle');
  const copyTimerRef = useRef(null);

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
    hp_company: '',
  });
  const [formStatus, setFormStatus] = useState({ type: 'idle', message: '', unconfigured: false });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl || typeof window === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      if (bridgePillRef.current && bridgeLeftRef.current && bridgeRightRef.current) {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: sectionEl,
              start: 'top 90%',
              once: true,
            },
          })
          .fromTo(
            bridgePillRef.current,
            { opacity: 0, scale: 0.9 },
            { opacity: 1, scale: 1, duration: 0.45, ease: 'power2.out' }
          )
          .fromTo(
            [bridgeLeftRef.current, bridgeRightRef.current],
            { scaleX: 0 },
            { scaleX: 1, duration: 0.65, ease: 'power3.out', stagger: 0.08 },
            '-=0.22'
          );
      }

      if (footerWordmarkRef.current) {
        gsap.fromTo(
          footerWordmarkRef.current,
          { yPercent: 26, opacity: 0.35 },
          {
            yPercent: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: footerWordmarkRef.current,
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: 0.7,
            },
          }
        );
      }
    }, sectionEl);

    return () => ctx.revert();
  }, []);

  const userEmail = profile.email || PROFILE.email;
  const userPhone = profile.phone || PROFILE.phone;
  const userLocation = profile.location || PROFILE.location;
  const userMaps = profile.maps || PROFILE.maps;
  const userName = profile.name || PROFILE.name;

  const handleCopyEmail = async (e) => {
    e?.preventDefault?.();
    e?.stopPropagation?.();
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(userEmail);
      } else {
        const ta = document.createElement('textarea');
        ta.value = userEmail;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopyStatus('copied');
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopyStatus('idle'), 2500);
    } catch (err) {
      setCopyStatus('error');
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopyStatus('idle'), 3000);
    }
  };

  const scrollToTop = (e) => {
    e.preventDefault();
    if (typeof window !== 'undefined' && typeof window.__scrollToSection === 'function') {
      window.__scrollToSection('home');
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setFormState((current) => ({ ...current, [name]: value }));
    if (formStatus.type !== 'idle') {
      setFormStatus({ type: 'idle', message: '', unconfigured: false });
    }
  };

  const handleFormSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setFormStatus({ type: 'idle', message: '', unconfigured: false });

    try {
      const response = await fetch('/api/contact', {
        body: JSON.stringify(formState),
        headers: { 'Content-Type': 'application/json' },
        method: 'POST',
      });
      const result = await response.json();

      if (!response.ok || !result.ok) {
        const isUnconfigured = response.status === 503 || result.configured === false;
        setFormStatus({
          type: 'error',
          message: result.error || 'Unable to send your message right now.',
          unconfigured: isUnconfigured,
        });
        return;
      }

      setFormStatus({
        type: 'success',
        message: result.message || "Message sent successfully. I'll be in touch soon.",
        unconfigured: false,
      });
      setFormState({ name: '', email: '', message: '', hp_company: '' });
    } catch (error) {
      setFormStatus({
        type: 'error',
        message: error.message || 'Unable to send your message right now.',
        unconfigured: false,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const mailtoFallbackHref = `mailto:${userEmail}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${formState.name || 'Visitor'}`
  )}&body=${encodeURIComponent(formState.message || '')}`;

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={styles.contactSection}
      aria-labelledby="contact-heading"
    >
      <div className={styles.bgGrid} aria-hidden="true" />
      <div className={styles.ambientGlow} aria-hidden="true" />

      {/* Transition Bridge */}
      <div className={styles.bridge} aria-hidden="true">
        <span ref={bridgeLeftRef} className={styles.bridgeLineLeft} />
        <div ref={bridgePillRef} className={styles.bridgePill}>
          <span className={styles.bridgeDot} />
          <span>05 // CREDENTIALS → 06 // GET IN TOUCH</span>
        </div>
        <span ref={bridgeRightRef} className={styles.bridgeLineRight} />
      </div>

      <div className={styles.container}>
        {/* Oversized Editorial Heading */}
        <div className={styles.headingBlock}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowDot} />
            <span>06 / GET IN TOUCH · AVAILABLE FOR 2026–27</span>
          </div>

          <h2 id="contact-heading" className={styles.headline}>
            <span className={styles.headlineSans}>Have an idea?</span>
            <span className={styles.headlineSerif}>Let&apos;s make it real.</span>
          </h2>

          <p className={styles.intro}>
            Whether it&apos;s a new opportunity, an engineering collaboration, or a conversation about AI and full-stack systems — I&apos;d love to connect.
          </p>

          <div className={styles.ctaRow}>
            <Magnetic>
              <a
                href={`mailto:${userEmail}`}
                className={styles.ctaPrimary}
                data-cursor="talk"
              >
                <RollingText>Start a conversation</RollingText>
                <FiArrowUpRight aria-hidden="true" />
              </a>
            </Magnetic>
            <Magnetic>
              <button
                type="button"
                onClick={handleCopyEmail}
                className={styles.ctaSecondary}
                data-cursor="copy"
              >
                {copyStatus === 'copied' ? <FiCheck /> : <FiCopy />}
                <RollingText>
                  {copyStatus === 'copied' ? 'Email copied!' : userEmail}
                </RollingText>
              </button>
            </Magnetic>
          </div>
        </div>

        {/* 4 Contact Info Cards */}
        <div className={styles.cardsGrid}>
          <motion.div
            className={styles.contactCard}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.48 }}
          >
            <div className={styles.cardIcon}>
              <FiAtSign aria-hidden="true" />
            </div>
            <div className={styles.cardBody}>
              <span className={styles.cardLabel}>Email Address</span>
              <strong className={styles.cardValue} title={userEmail}>
                {userEmail}
              </strong>
              <span className={styles.cardSubtitle}>Direct inbox response</span>
            </div>
            <div className={styles.cardActions}>
              <button
                type="button"
                onClick={handleCopyEmail}
                data-cursor="copy"
                className={`${styles.copyBtn} ${
                  copyStatus === 'copied' ? styles.copySuccess : ''
                }`}
                aria-label="Copy email address"
              >
                {copyStatus === 'copied' ? <FiCheck /> : copyStatus === 'error' ? <FiAlertCircle /> : <FiCopy />}
                <span>{copyStatus === 'copied' ? 'Copied' : copyStatus === 'error' ? 'Error' : 'Copy'}</span>
              </button>
            </div>
          </motion.div>

          <motion.a
            href={`tel:${userPhone}`}
            className={styles.contactCard}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.48, delay: 0.05 }}
            data-cursor="arrow"
          >
            <div className={styles.cardIcon}>
              <FiPhone aria-hidden="true" />
            </div>
            <div className={styles.cardBody}>
              <span className={styles.cardLabel}>Direct Phone</span>
              <strong className={styles.cardValue}>{userPhone}</strong>
              <span className={styles.cardSubtitle}>Call or WhatsApp</span>
            </div>
            <FiArrowUpRight className={styles.cardArrow} aria-hidden="true" />
          </motion.a>

          <motion.a
            href={userMaps}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contactCard}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.48, delay: 0.1 }}
            data-cursor="arrow"
          >
            <div className={styles.cardIcon}>
              <FiMapPin aria-hidden="true" />
            </div>
            <div className={styles.cardBody}>
              <span className={styles.cardLabel}>Based In</span>
              <strong className={styles.cardValue}>{userLocation}</strong>
              <span className={styles.cardSubtitle}>Andhra Pradesh, India</span>
            </div>
            <FiArrowUpRight className={styles.cardArrow} aria-hidden="true" />
          </motion.a>

          <motion.div
            className={styles.contactCard}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.48, delay: 0.15 }}
          >
            <div className={styles.cardIcon}>
              <FiClock aria-hidden="true" />
            </div>
            <div className={styles.cardBody}>
              <span className={styles.cardLabel}>Local Time</span>
              <strong className={styles.cardValue}>
                <ContactLocalClock />
              </strong>
              <span className={styles.cardSubtitle}>Asia/Kolkata (UTC +05:30)</span>
            </div>
          </motion.div>
        </div>

        {/* Project Inquiry Form Panel */}
        <motion.div
          className={styles.formPanel}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.55 }}
        >
          <div className={styles.formIntro}>
            <span className={styles.formEyebrow}>Let&apos;s collaborate</span>
            <h3>Tell me what you&apos;re working on.</h3>
            <p>
              Share a little context and I&apos;ll get back to you with thoughtful next steps, usually within 24 hours.
            </p>
            <div className={styles.formMeta}>
              <span>
                <i className={styles.formMetaDot} /> Open to select roles &amp; projects
              </span>
              <span>Full-Stack · AI · Product Engineering</span>
            </div>
          </div>

          <form className={styles.contactForm} onSubmit={handleFormSubmit}>
            <div className={styles.formFields}>
              <label className={styles.field}>
                <span>Your name</span>
                <input
                  type="text"
                  name="name"
                  value={formState.name}
                  onChange={handleFormChange}
                  placeholder="Jane Smith"
                  autoComplete="name"
                  minLength={2}
                  maxLength={100}
                  required
                />
              </label>

              <label className={styles.field}>
                <span>Email address</span>
                <input
                  type="email"
                  name="email"
                  value={formState.email}
                  onChange={handleFormChange}
                  placeholder="jane@company.com"
                  autoComplete="email"
                  maxLength={150}
                  required
                />
              </label>

              <label className={`${styles.field} ${styles.fieldFull}`}>
                <span>Project Details</span>
                <textarea
                  name="message"
                  value={formState.message}
                  onChange={handleFormChange}
                  placeholder="Tell me about your idea, timeline, or scope..."
                  minLength={10}
                  maxLength={3000}
                  rows={4}
                  required
                />
                <small>{formState.message.length}/3000 (min 10)</small>
              </label>
            </div>

            <input
              className={styles.honeypot}
              type="text"
              name="hp_company"
              value={formState.hp_company}
              onChange={handleFormChange}
              tabIndex="-1"
              autoComplete="off"
              aria-hidden="true"
            />

            <div className={styles.formFooter}>
              <div className={styles.statusArea} role="status" aria-live="polite">
                {formStatus.message && (
                  <p className={`${styles.formStatus} ${styles[`status_${formStatus.type}`]}`}>
                    {formStatus.message}
                  </p>
                )}
                {formStatus.unconfigured && (
                  <a href={mailtoFallbackHref} className={styles.mailtoFallback}>
                    Open in Mail App <FiArrowUpRight aria-hidden="true" />
                  </a>
                )}
              </div>

              <button type="submit" className={styles.formSubmit} disabled={isSubmitting}>
                <span>{isSubmitting ? 'Sending...' : 'Send message'}</span>
                {isSubmitting ? <span className={styles.spinner} /> : <FiSend aria-hidden="true" />}
              </button>
            </div>
          </form>
        </motion.div>

        <div className={styles.divider} aria-hidden="true" />

        {/* 4-Column Directory Grid with RollingText */}
        <div className={styles.directoryGrid}>
          {FOOTER_GROUPS.map((group) => (
            <div className={styles.directoryCol} key={group.label}>
              <span className={styles.directoryLabel}>{group.label}</span>
              <div className={styles.directoryLinks}>
                {group.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.directoryLink}
                    data-cursor="arrow"
                  >
                    <RollingText>{link.label}</RollingText>
                    <FiArrowUpRight className={styles.linkArrow} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Meta Bar */}
        <footer className={styles.bottomBar}>
          <span className={styles.copyright}>
            © {new Date().getFullYear()} {userName}
          </span>
          <span className={styles.crafted}>
            Crafted with precision &amp; care <FiCode aria-hidden="true" />
          </span>
          <button
            onClick={scrollToTop}
            type="button"
            className={styles.backToTop}
            aria-label="Scroll back to top of page"
          >
            <RollingText>Back to top</RollingText>
            <FiArrowUp aria-hidden="true" />
          </button>
        </footer>
      </div>

      {/* Giant Editorial Footer Wordmark Reveal */}
      <div className={styles.wordmarkClip} aria-hidden="true">
        <div ref={footerWordmarkRef} className={styles.footerWordmark}>
          <span>PRATYUSH</span>
          <em>Pandey.</em>
        </div>
      </div>
    </section>
  );
});

export default ContactSection;
