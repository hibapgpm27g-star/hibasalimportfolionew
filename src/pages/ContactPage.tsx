import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Send,
  Youtube,
} from 'lucide-react';
import { site } from '../data/site';
import { faq } from '../data/faq';
import { usePageMeta } from '../utils/seo';
import { track } from '../utils/analytics';
import { ScrollReveal } from '../components/ScrollReveal';

export function ContactPage() {
  usePageMeta({
    title: 'Contact — Let’s Make Some Noise',
    description:
      'Get in touch with Hiba for Marketing, Market Analytics, Consulting, Sales, Brand, Product Management, Growth, Operations, or Strategy roles.',
    path: '/contact',
  });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Brand / Product Marketing');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<string | null>(faq[0]?.id || null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    track('contact_form_submit', { topic });
  };

  const mailtoHref = `mailto:${site.contact.email}?subject=${encodeURIComponent(
    `[${topic}] Hello Hiba — from ${name || 'Portfolio Visitor'}`
  )}&body=${encodeURIComponent(
    `${message}\n\nFrom: ${name} (${email})`
  )}`;

  return (
    <div>
      {/* Hot Pink Header */}
      <section className="bg-[#FF1777] text-[#FAF6F0] border-b-[3px] border-[#120D16] dark:border-[#FF1777] py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <span className="font-mono-label text-xs font-bold uppercase tracking-widest bg-[#120D16] text-[#D4FF1E] px-3 py-1 rounded-sm inline-block">
            10 / LET’S TALK
          </span>
          <h1 className="font-display text-4xl sm:text-6xl uppercase leading-none mt-4 text-balance">
            LET’S MAKE SOME NOISE
          </h1>
          <p className="mt-3 text-base sm:text-lg max-w-3xl opacity-95">
            Hiring for Marketing, Market Analytics, Consulting, Sales, Brand,
            Product Management, Growth, Operations, or Strategy? Drop a note below
            or grab my resume directly.
          </p>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-14 space-y-16">
        {/* Direct Channels + Brief Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-5 space-y-5">
            <div className="brutal-card bg-[#D4FF1E] text-[#120D16] p-6 sm:p-8 space-y-4">
              <span className="font-mono-label text-xs font-bold uppercase tracking-widest">
                Direct Channels
              </span>
              <h2 className="font-display text-2xl sm:text-3xl uppercase">
                Skip the formality
              </h2>

              <div className="space-y-3 pt-2">
                {site.contact.email ? (
                  <a
                    href={`mailto:${site.contact.email}`}
                    onClick={() => track('contact_email_click', { source: 'contact_page' })}
                    className="flex items-center justify-between gap-3 p-3.5 rounded-md bg-[#FAF6F0] border-2 border-[#120D16] hover:bg-[#B2ECEE] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5 font-bold text-sm truncate">
                      <Mail className="w-4 h-4 text-[#FF1777] shrink-0" aria-hidden="true" />
                      <span className="truncate">{site.contact.email}</span>
                    </span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                ) : (
                  <div className="p-3.5 rounded-md bg-[#FAF6F0] border-2 border-[#120D16] text-sm font-medium">
                    Use the inquiry form to send a brief directly.
                  </div>
                )}

                {site.contact.phone && (
                  <a
                    href={`tel:${site.contact.phone}`}
                    onClick={() => track('contact_phone_click', { source: 'contact_page' })}
                    className="flex items-center justify-between gap-3 p-3.5 rounded-md bg-[#FAF6F0] border-2 border-[#120D16] hover:bg-[#B2ECEE] transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5 font-bold text-sm truncate">
                      <Phone className="w-4 h-4 text-[#6600FF] shrink-0" aria-hidden="true" />
                      <span className="truncate">{site.contact.phone}</span>
                    </span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                )}
              </div>

              {(site.contact.linkedin.startsWith('http') ||
                site.contact.instagram.startsWith('http') ||
                site.contact.youtube.startsWith('http')) && (
                <div className="flex flex-wrap gap-2.5 pt-2">
                  {site.contact.linkedin.startsWith('http') && (
                    <a
                      href={site.contact.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="brutal-btn bg-[#FAF6F0] text-[#120D16] px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </a>
                  )}
                  {site.contact.instagram.startsWith('http') && (
                    <a
                      href={site.contact.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="brutal-btn bg-[#FAF6F0] text-[#120D16] px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Instagram</span>
                    </a>
                  )}
                  {site.contact.youtube.startsWith('http') && (
                    <a
                      href={site.contact.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="brutal-btn bg-[#FAF6F0] text-[#120D16] px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      <Youtube className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>YouTube</span>
                    </a>
                  )}
                </div>
              )}
            </div>

            <div className="brutal-card bg-[#B2ECEE] text-[#120D16] p-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="font-mono-label text-xs font-bold uppercase">
                  Need the 1-pager?
                </div>
                <div className="font-bold text-lg">Download or view resume</div>
              </div>
              <div className="flex flex-wrap gap-2">
                {site.contact.resumePath && (
                  <a
                    href={site.contact.resumePath}
                    download="Hiba_Salim_Resume.pdf"
                    onClick={() => track('resume_download', { source: 'contact_page' })}
                    className="brutal-btn bg-[#FF1777] text-[#FAF6F0] px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                )}
                <Link
                  to="/resume"
                  className="brutal-btn bg-[#FAF6F0] text-[#120D16] px-4 py-2 text-xs font-bold"
                >
                  View page
                </Link>
              </div>
            </div>
          </div>

          {/* Right: Interactive Inquiry Form */}
          <div className="lg:col-span-7 brutal-card bg-white dark:bg-[#1A1324] text-[#120D16] dark:text-[#FAF6F0] p-6 sm:p-8">
            <span className="font-mono-label text-xs font-bold uppercase tracking-widest text-[#FF1777]">
              Send A Brief
            </span>
            <h2 className="font-display text-2xl sm:text-3xl uppercase mt-1 mb-6">
              Start A Conversation
            </h2>

            {submitted ? (
              <div className="p-6 rounded-md bg-[#D4FF1E] text-[#120D16] border-[3px] border-[#120D16] space-y-4">
                <div className="inline-flex items-center gap-2 font-mono-label text-xs font-bold uppercase">
                  <CheckCircle2 className="w-5 h-5 text-[#FF1777]" aria-hidden="true" />
                  <span>Brief Ready</span>
                </div>
                <h3 className="font-display text-2xl uppercase">
                  Thanks, {name}!
                </h3>
                <p className="text-sm font-medium">
                  Your note is queued up. Click below to open it directly in your
                  email client, or reset the form to edit.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={mailtoHref}
                    className="brutal-btn bg-[#FF1777] text-[#FAF6F0] px-5 py-2.5 text-sm font-bold inline-flex items-center gap-2"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Open in Mail App</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="brutal-btn bg-[#FAF6F0] text-[#120D16] px-5 py-2.5 text-sm font-bold"
                  >
                    Send another note
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono-label text-xs font-bold uppercase mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex from Acme"
                      className="w-full px-4 py-3 rounded-md border-2 border-[#120D16] dark:border-[#FF1777] bg-[#FAF6F0] dark:bg-[#0E0A14] text-[#120D16] dark:text-[#FAF6F0] text-sm font-medium"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono-label text-xs font-bold uppercase mb-1.5"
                    >
                      Work Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-3 rounded-md border-2 border-[#120D16] dark:border-[#FF1777] bg-[#FAF6F0] dark:bg-[#0E0A14] text-[#120D16] dark:text-[#FAF6F0] text-sm font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block font-mono-label text-xs font-bold uppercase mb-1.5"
                  >
                    What Are We Talking About?
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-4 py-3 rounded-md border-2 border-[#120D16] dark:border-[#FF1777] bg-[#FAF6F0] dark:bg-[#0E0A14] text-[#120D16] dark:text-[#FAF6F0] text-sm font-medium"
                  >
                    <option value="Brand / Product Marketing">Brand / Product Marketing</option>
                    <option value="Market Analytics, Growth & Operations">Market Analytics, Growth &amp; Operations</option>
                    <option value="Consulting & Strategy">Consulting &amp; Strategy</option>
                    <option value="Sales & Channel Strategy">Sales &amp; Channel Strategy</option>
                    <option value="Product Management">Product Management</option>
                    <option value="Speaking / Case Collab">Speaking / Case Collab</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono-label text-xs font-bold uppercase mb-1.5"
                  >
                    The Brief
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the team, role, or messy problem..."
                    className="w-full px-4 py-3 rounded-md border-2 border-[#120D16] dark:border-[#FF1777] bg-[#FAF6F0] dark:bg-[#0E0A14] text-[#120D16] dark:text-[#FAF6F0] text-sm font-medium"
                  />
                </div>

                <button
                  type="submit"
                  className="brutal-btn bg-[#FF1777] text-[#FAF6F0] px-7 py-3.5 text-sm font-bold inline-flex items-center gap-2"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Prepare message</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* FAQ Accordion */}
        <ScrollReveal>
          <section>
            <span className="font-mono-label text-xs font-bold uppercase tracking-widest text-[#FF1777]">
              Quick Answers
            </span>
            <h2 className="font-display text-3xl sm:text-4xl uppercase mt-1 mb-6">
              Frequently Asked Questions
            </h2>

            <div className="space-y-3">
              {faq.map((item) => {
                const isOpen = openFaq === item.id;
                return (
                  <div
                    key={item.id}
                    className="brutal-card-sm bg-white dark:bg-[#1A1324] text-[#120D16] dark:text-[#FAF6F0] overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : item.id)}
                      className="w-full text-left p-5 flex items-center justify-between gap-4 hover:bg-[#B2ECEE]/35 dark:hover:bg-[#FF1777]/15 transition-colors"
                    >
                      <span className="font-bold text-base sm:text-lg">
                        {item.question}
                      </span>
                      <span className="w-9 h-9 rounded-md border-2 border-[#120D16] dark:border-[#FF1777] bg-[#D4FF1E] text-[#120D16] flex items-center justify-center shrink-0">
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-4 h-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-2 border-t-2 border-[#120D16]/10 dark:border-[#FAF6F0]/15 text-sm sm:text-base leading-relaxed opacity-90">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </ScrollReveal>
      </div>
    </div>
  );
}
