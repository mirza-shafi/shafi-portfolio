import { useState, useRef, useEffect } from 'react';
import { trackEvent } from '../utils/analytics';

const EMAILJS_SERVICE = import.meta.env.PUBLIC_EMAILJS_SERVICE_ID || 'mirzashafi';
const EMAILJS_TEMPLATE = import.meta.env.PUBLIC_EMAILJS_TEMPLATE_ID || 'template_p0bnlwi';
const EMAILJS_PUBLIC_KEY = import.meta.env.PUBLIC_EMAILJS_PUBLIC_KEY || 'BFgCJPL9cThWSOSvD';

export default function ContactForm() {
  const formRef = useRef(null);
  const liveRegionRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    inquiryType: 'Engineering Role / Recruitment',
    message: '',
    website: '', // Honeypot field for spam protection
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Sync aria-invalid & aria-describedby with CSS :user-invalid (with fallback for older browsers)
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const supportsUserInvalid =
      typeof CSS !== 'undefined' && CSS.supports && CSS.supports('selector(:user-invalid)');
    const dirtyState = new WeakMap();
    let announceTimer;

    const linkError = (el, shown) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const announceError = (el) => {
      const errorEl = document.getElementById(el.dataset.error || '');
      if (!errorEl || !liveRegionRef.current) return;
      clearTimeout(announceTimer);
      liveRegionRef.current.textContent = '';
      announceTimer = setTimeout(() => {
        if (liveRegionRef.current) {
          liveRegionRef.current.textContent = errorEl.textContent || '';
        }
      }, 450);
    };

    const syncAria = (el, announce = false) => {
      if (!el?.matches?.('input, textarea, select') || el.name === 'website') return;
      let isInvalid = false;

      if (supportsUserInvalid) {
        isInvalid = el.matches(':user-invalid');
      } else {
        const state = dirtyState.get(el);
        isInvalid = Boolean(state?.hasBlurred && !el.validity.valid);
        el.classList.toggle('user-invalid-fallback', isInvalid);
      }

      el.setAttribute('aria-invalid', isInvalid ? 'true' : 'false');
      linkError(el, isInvalid);
      if (isInvalid && announce) {
        announceError(el);
      }
    };

    // Initialize every field at aria-invalid="false" so Firefox/Safari don't announce premature errors
    form.querySelectorAll('input:not([name="website"]), textarea, select').forEach((el) => {
      el.setAttribute('aria-invalid', 'false');
    });

    const onBlur = (e) => {
      const el = e.target;
      if (!supportsUserInvalid && el.checkValidity) {
        const state = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
        state.hasBlurred = true;
        dirtyState.set(el, state);
      }
      syncAria(el, true);
    };

    const onInput = (e) => {
      const el = e.target;
      if (!supportsUserInvalid && el.checkValidity) {
        const state = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
        state.hasInteracted = true;
        dirtyState.set(el, state);
      }
      syncAria(el, false);
    };

    const onInvalid = (e) => {
      const el = e.target;
      if (!supportsUserInvalid) {
        dirtyState.set(el, { hasInteracted: true, hasBlurred: true });
      }
      syncAria(el, false);
    };

    form.addEventListener('blur', onBlur, true);
    form.addEventListener('input', onInput);
    form.addEventListener('invalid', onInvalid, true);

    return () => {
      clearTimeout(announceTimer);
      form.removeEventListener('blur', onBlur, true);
      form.removeEventListener('input', onInput);
      form.removeEventListener('invalid', onInvalid, true);
    };
  }, [sent]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    // Spam honeypot check
    if (formData.website.trim() !== '') {
      setSent(true);
      return;
    }

    const form = formRef.current;
    if (form && !form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    setSending(true);
    try {
      const emailjs = (await import('@emailjs/browser')).default;
      await emailjs.send(
        EMAILJS_SERVICE,
        EMAILJS_TEMPLATE,
        {
          name: formData.name.trim(),
          from_name: formData.name.trim(),
          from_email: formData.email.trim(),
          subject: formData.subject.trim() || formData.inquiryType,
          message: `Inquiry Type: ${formData.inquiryType}\nSubject: ${formData.subject.trim()}\n\n${formData.message.trim()}`,
        },
        EMAILJS_PUBLIC_KEY
      );
      trackEvent('contact_submit', { inquiryType: formData.inquiryType });
      setSent(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        inquiryType: 'Engineering Role / Recruitment',
        message: '',
        website: '',
      });
    } catch {
      setSubmitError(
        'Unable to send message right now. Please email mirza.md.shafi.uddin@gmail.com directly.'
      );
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div className="form-status form-status-success" role="status">
        <p style={{ fontWeight: 600, marginBottom: '6px' }}>Message sent successfully.</p>
        <p style={{ fontSize: '0.86rem', marginBottom: '14px' }}>
          Thank you for reaching out. I will review your message and respond promptly.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="btn btn-secondary btn-sm"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <>
      <div ref={liveRegionRef} aria-live="polite" className="visually-hidden" />
      <form ref={formRef} className="contact-form" onSubmit={handleSubmit} noValidate>
        {/* Honeypot anti-spam field */}
        <div className="hp-field" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={formData.website}
            onChange={(e) => setFormData((p) => ({ ...p, website: e.target.value }))}
          />
        </div>

        <div className="form-row">
          <div className="form-field">
            <label htmlFor="contact-name">Name *</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              minLength={2}
              autoComplete="name"
              placeholder="Your full name"
              className="form-input"
              data-error="contact-name-error"
              value={formData.name}
              onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
            />
            <span id="contact-name-error" className="field-error">
              Please enter your name (at least 2 characters).
            </span>
          </div>

          <div className="form-field">
            <label htmlFor="contact-email">Email *</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@company.com"
              className="form-input"
              data-error="contact-email-error"
              value={formData.email}
              onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
            />
            <span id="contact-email-error" className="field-error">
              Please enter a valid email address (for example, you@company.com).
            </span>
          </div>
        </div>

        <div className="form-row">
          <div className="form-field">
            <label htmlFor="contact-subject">Subject *</label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              required
              minLength={3}
              placeholder="e.g. AI Engineer Role / Technical Collaboration"
              className="form-input"
              data-error="contact-subject-error"
              value={formData.subject}
              onChange={(e) => setFormData((p) => ({ ...p, subject: e.target.value }))}
            />
            <span id="contact-subject-error" className="field-error">
              Please enter a brief subject for your message.
            </span>
          </div>

          <div className="form-field">
            <label htmlFor="contact-inquiry-type">Inquiry Type</label>
            <select
              id="contact-inquiry-type"
              name="inquiryType"
              className="form-input"
              value={formData.inquiryType}
              onChange={(e) => setFormData((p) => ({ ...p, inquiryType: e.target.value }))}
            >
              <option value="Engineering Role / Recruitment">Engineering Role / Recruitment</option>
              <option value="Technical Collaboration">Technical Collaboration</option>
              <option value="NairoChat / Product Inquiry">NairoChat / Product Inquiry</option>
              <option value="Advisory / Freelance Inquiry">Advisory / Freelance Inquiry</option>
            </select>
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="contact-message">Message *</label>
          <span id="contact-message-hint" className="form-hint">
            Share role details, team focus, or project context.
          </span>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            minLength={10}
            aria-describedby="contact-message-hint"
            data-error="contact-message-error"
            placeholder="Tell me about the engineering role, team, or problem you are working on..."
            className="form-input"
            value={formData.message}
            onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
          />
          <span id="contact-message-error" className="field-error">
            Please enter a message of at least 10 characters.
          </span>
        </div>

        {submitError && (
          <div className="form-status form-status-error" role="alert">
            {submitError}
          </div>
        )}

        <button type="submit" className="btn btn-primary w-full" disabled={sending}>
          {sending ? 'Sending message...' : 'Send Message'}
        </button>
      </form>
    </>
  );
}
