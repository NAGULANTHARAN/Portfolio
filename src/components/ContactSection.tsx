import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, useRef, useState } from 'react';
import { Lang, PERSONAL_CONFIG } from '../data/portfolioData';
import { HandwrittenHeading } from './HandwrittenHeading';

gsap.registerPlugin(ScrollTrigger);

interface ContactSectionProps {
  lang: Lang;
}

type SubmitState = 'idle' | 'submitting' | 'sent' | 'fallback' | 'error';
type FocusField = 'none' | 'name' | 'email' | 'message';

export function ContactSection({ lang }: ContactSectionProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const arrowRef = useRef<SVGPathElement | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [focusedField, setFocusedField] = useState<FocusField>('none');
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [feedbackMsg, setFeedbackMsg] = useState('');

  const accent = lang === 'es' ? '#07BCB4' : '#F1501B';

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const isFormComplete =
    name.trim().length >= 2 && isEmailValid && message.trim().length >= 10;

  let characterState = 'state-idle';
  let bubbleText = 'Hey! Drop me a message.';
  if (submitState === 'sent') {
    characterState = 'state-sent';
    bubbleText = 'Got it! Talk soon.';
  } else if (isFormComplete && focusedField === 'none') {
    characterState = 'state-ready';
    bubbleText = 'Ready to send!';
  } else if (focusedField === 'name') {
    characterState = 'state-name';
    bubbleText = 'Nice to meet you!';
  } else if (focusedField === 'email') {
    characterState = 'state-email';
    bubbleText = 'Where should I reply?';
  } else if (focusedField === 'message') {
    characterState = 'state-message';
    bubbleText = "Tell me what's on your mind!";
  }

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const arrow = arrowRef.current;
    if (!wrap || !arrow) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const len = arrow.getTotalLength();

    if (prefersReduced) {
      arrow.style.strokeDasharray = 'none';
      arrow.style.strokeDashoffset = '0';
      return;
    }

    arrow.style.strokeDasharray = `${len}`;
    arrow.style.strokeDashoffset = `${len}`;

    const ctx = gsap.context(() => {
      gsap.to(arrow, {
        strokeDashoffset: 0,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: wrap,
          start: 'top 82%',
          toggleActions: 'play none none reverse',
        },
      });
    }, wrap);

    return () => ctx.revert();
  }, [lang]);

  const buildMailtoHref = () => {
    const mailSubject = encodeURIComponent(
      `Portfolio Inquiry — ${name.trim() || 'Hello'}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    return `mailto:${PERSONAL_CONFIG.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitState === 'submitting') return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setSubmitState('error');
      setFeedbackMsg('Please enter your name.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setSubmitState('error');
      setFeedbackMsg('Please enter a valid email address.');
      return;
    }

    if (trimmedMessage.length < 10) {
      setSubmitState('error');
      setFeedbackMsg('Please write a brief message (at least 10 characters).');
      return;
    }

    if (PERSONAL_CONFIG.contactEndpoint) {
      setSubmitState('submitting');
      setFeedbackMsg('');
      try {
        const res = await fetch(PERSONAL_CONFIG.contactEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
          }),
        });

        if (!res.ok) throw new Error('Submission failed');

        setSubmitState('sent');
        setFeedbackMsg('Message sent successfully. Thank you for reaching out!');
        setName('');
        setEmail('');
        setMessage('');
      } catch {
        setSubmitState('error');
        setFeedbackMsg(
          `Unable to send automatically right now. Please email ${PERSONAL_CONFIG.email} directly.`
        );
      }
      return;
    }

    setSubmitState('fallback');
    setFeedbackMsg(
      'Direct email backend is not configured yet — your message has been prepared for your email app.'
    );
    window.location.href = buildMailtoHref();
  };

  return (
    <section
      id="contact"
      className="notebook-section contact-notebook-section"
      data-pen-anchor="contact"
      data-pen-side="center"
      aria-labelledby="contact-heading"
    >
      <div ref={wrapRef} className="contact-notebook-center">
        <HandwrittenHeading
          id="contact-heading"
          eyebrow="05 · Contact"
          title="Let's Build Something Together."
          lang={lang}
          align="center"
        />

        <p className="contact-hand-copy">
          Have something in mind? I&apos;d love to hear from you.
        </p>

        <div className="contact-meta-strip">
          <span className="contact-location-chip">
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke={accent}
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {PERSONAL_CONFIG.location}
          </span>

          <a href={PERSONAL_CONFIG.mailto} className="work-external-link">
            {PERSONAL_CONFIG.email}
          </a>
        </div>

        <div className="contact-social-row">
          {PERSONAL_CONFIG.social.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="work-external-link"
            >
              {s.name} ↗
            </a>
          ))}
        </div>

        {/* Letter Form + Existing Developer Character Peeking From Beside It */}
        <div className="contact-letter-stage">
          <div className={`contact-peeking-character ${characterState}`} aria-hidden="true">
            <div className="character-speech-bubble">
              <span>{bubbleText}</span>
              <svg className="character-bubble-arrow" viewBox="0 0 36 22" fill="none">
                <path
                  ref={arrowRef}
                  d="M 4 4 C 14 6, 22 12, 30 18 M 20 18 L 31 18 L 28 8"
                  stroke={accent}
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <img
              src="/emoji-en.png"
              alt=""
              className="character-peek-img"
              loading="lazy"
            />
          </div>

          <form
            className="notebook-contact-form letter-contact-form"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="form-field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                type="text"
                required
                placeholder="Your name"
                value={name}
                onFocus={() => setFocusedField('name')}
                onBlur={() => setFocusedField('none')}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                type="email"
                required
                placeholder="Your email address"
                value={email}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField('none')}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows={4}
                required
                placeholder="Tell me what's on your mind..."
                value={message}
                onFocus={() => setFocusedField('message')}
                onBlur={() => setFocusedField('none')}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            {feedbackMsg && (
              <div className={`contact-feedback ${submitState}`} role="status" aria-live="polite">
                <p>{feedbackMsg}</p>
                {(submitState === 'fallback' || submitState === 'error') && (
                  <a href={buildMailtoHref()} className="contact-fallback-link">
                    Open in email client ↗
                  </a>
                )}
              </div>
            )}

            <button
              type="submit"
              className={`btn-notebook btn-notebook-ink contact-submit-btn ${isFormComplete ? 'is-ready' : ''}`}
              disabled={submitState === 'submitting'}
            >
              {submitState === 'submitting' ? 'Sending…' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
