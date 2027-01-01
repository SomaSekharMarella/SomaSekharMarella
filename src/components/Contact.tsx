import { useState, type FormEvent } from 'react';
import { FaEnvelope, FaGithub, FaLinkedin, FaPaperPlane } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { links } from '../data/links';
import { Section } from './Section';

// Public by design (see .env.example). Without it the form opens the visitor's email app.
const ACCESS_KEY: string | undefined = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

type Status = 'idle' | 'submitting' | 'success' | 'error' | 'mailto';

const messages: Partial<Record<Status, string>> = {
  success: 'Message sent. Thank you, I will get back to you soon.',
  error: `Your message could not be sent. Please try again, or email me at ${links.email}.`,
  mailto: `Your email app should open with the message ready to send. If it does not, email me at ${links.email}.`,
};

const contacts = [
  { label: links.email, href: `mailto:${links.email}`, Icon: FaEnvelope },
  { label: 'LinkedIn', href: links.linkedin, Icon: FaLinkedin },
  { label: 'GitHub', href: links.github, Icon: FaGithub },
  { label: 'LeetCode', href: links.leetcode, Icon: SiLeetcode },
];

export function Contact() {
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name'));
    const email = String(data.get('email'));
    const message = String(data.get('message'));
    const subject = `Portfolio message from ${name}`;

    if (!ACCESS_KEY) {
      const body = `${message}\n\n${name}\n${email}`;
      window.location.href = `mailto:${links.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus('mailto');
      return;
    }

    setStatus('submitting');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject,
          name,
          email,
          message,
          botcheck: data.get('botcheck') === 'on',
        }),
        signal: AbortSignal.timeout(15000),
      });
      const result = await res.json();
      // Only report success once the service confirms it accepted the message
      if (!res.ok || result.success !== true) throw new Error('Delivery not confirmed');
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <Section id="contact" className="contact">
      <div className="container">
        <h2 className="section-heading">Contact</h2>
        <p className="section-sub">Let&apos;s build something great together.</p>

        <div className="contact__grid">
          <form className="card contact__form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" autoComplete="name" required maxLength={100} />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" autoComplete="email" required maxLength={200} />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows={5} required maxLength={5000} />
            </div>
            {/* Honeypot: hidden from people, ticked by simple spam bots */}
            <input
              type="checkbox"
              name="botcheck"
              className="contact__trap"
              tabIndex={-1}
              aria-hidden
              autoComplete="off"
            />
            <button type="submit" className="btn btn--primary" disabled={status === 'submitting'}>
              <FaPaperPlane aria-hidden />
              {status === 'submitting' ? 'Sending…' : ACCESS_KEY ? 'Send Message' : 'Write Email'}
            </button>
            <p
              className={`contact__status ${status === 'error' ? 'contact__status--error' : ''}`}
              role="status"
            >
              {messages[status]}
            </p>
          </form>

          <div className="card contact__info">
            <h3 className="card-title">Connect with me</h3>
            <p className="contact__info-desc">
              I&apos;m always open to discussing web3, system architecture, or partnership
              opportunities.
            </p>
            <ul className="contact__list">
              {contacts.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="contact__link"
                    {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                  >
                    <Icon className="contact__icon" aria-hidden />
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
