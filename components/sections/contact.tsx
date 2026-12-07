"use client";

import { motion } from "framer-motion";
import { Check, Copy, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import {
  FaGithub,
  FaLinkedin,
  FaXTwitter,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa6";
import { personalInfo } from "@/data/portfolio";

const initialForm = {
  name: "",
  email: "",
  message: "",
  botcheck: "",
};

const RAW_WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "";
const WEB3FORMS_KEY =
  RAW_WEB3FORMS_KEY.match(
    /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i
  )?.[0] ?? "";

export function ContactSection() {
  const [form, setForm] = useState(initialForm);
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusType, setStatusType] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState(
    WEB3FORMS_KEY
      ? "Send a message directly here — I will receive an instant email notification."
      : "Fill out the form to send a message directly or via your mail app."
  );

  const handleCopy = async (field: "email" | "phone", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const socialLinks = [
    { icon: FaGithub, href: `https://github.com/${personalInfo.github}`, label: "GitHub" },
    { icon: FaLinkedin, href: `https://linkedin.com/in/${personalInfo.linkedin}`, label: "LinkedIn" },
    { icon: FaWhatsapp, href: "https://wa.me/917282982467", label: "WhatsApp" },
    { icon: FaXTwitter, href: `https://x.com/${personalInfo.twitter}`, label: "Twitter" },
    { icon: FaInstagram, href: `https://instagram.com/${personalInfo.instagram}`, label: "Instagram" },
  ];

  const openMailDraft = () => {
    const subject = `Portfolio inquiry from ${form.name}`;
    const body = [
      `Hi Himanshu,`,
      "",
      `My name is ${form.name}.`,
      `You can reach me at ${form.email}.`,
      "",
      form.message,
      "",
      "Best regards,",
      form.name,
    ].join("\n");

    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatusType("idle");
    setStatusMessage("Opening your email app with a ready-to-send draft.");
    window.location.href = mailtoUrl;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (form.botcheck.trim().length > 0) {
      return;
    }

    if (!WEB3FORMS_KEY || WEB3FORMS_KEY === "your_web3forms_access_key_here") {
      openMailDraft();
      return;
    }

    setIsSubmitting(true);
    setStatusType("idle");
    setStatusMessage("Sending your message...");

    try {
      const formData = new FormData();
      formData.append("access_key", WEB3FORMS_KEY);
      formData.append("subject", `Portfolio inquiry from ${form.name.trim()}`);
      formData.append("from_name", "Himanshu Portfolio");
      formData.append("name", form.name.trim());
      formData.append("email", form.email.trim());
      formData.append("message", form.message.trim());

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
        signal: AbortSignal.timeout(15000),
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && data.success) {
        setStatusType("success");
        setStatusMessage(
          "Message sent! Himanshu has been notified via email and will reply soon."
        );
        setForm(initialForm);
      } else {
        setStatusType("error");
        setStatusMessage(
          data.message ||
            "Could not send right now. Please tap the email address or WhatsApp directly."
        );
      }
    } catch {
      setStatusType("error");
      setStatusMessage(
        "Could not reach email service. Please check your internet or tap Email / WhatsApp directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-12 sm:py-16 lg:py-20 xl:py-24 bg-background-secondary relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 font-[family-name:var(--font-sora)]">
            Let&apos;s Work Together
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-5 sm:mb-6" />
          <p className="text-sm sm:text-base text-foreground-secondary max-w-2xl mx-auto">
            Interested in research collaboration, projects, or opportunities? I would love to
            discuss how we can work together.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card p-5 sm:p-8 space-y-6 sm:space-y-8"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3.5 sm:gap-4 min-w-0">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold mb-1">Email</h3>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-sm sm:text-base text-foreground-secondary hover:text-primary transition-colors break-all"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("email", personalInfo.email)}
                aria-label="Copy email address"
                className="shrink-0 min-w-[40px] min-h-[40px] px-2.5 rounded-lg bg-surface hover:bg-surface-hover border border-border hover:border-primary text-xs font-medium text-foreground-secondary hover:text-foreground flex items-center gap-1.5 transition-colors"
              >
                {copiedField === "email" ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-success" />
                    <span className="text-success">Copied</span>
                  </>
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3.5 sm:gap-4 min-w-0">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold mb-1">Phone</h3>
                  <a
                    href={`tel:${personalInfo.phone.replace(/\s+/g, "")}`}
                    className="text-sm sm:text-base text-foreground-secondary hover:text-primary transition-colors"
                  >
                    {personalInfo.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("phone", personalInfo.phone)}
                aria-label="Copy phone number"
                className="shrink-0 min-w-[40px] min-h-[40px] px-2.5 rounded-lg bg-surface hover:bg-surface-hover border border-border hover:border-primary text-xs font-medium text-foreground-secondary hover:text-foreground flex items-center gap-1.5 transition-colors"
              >
                {copiedField === "phone" ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-success" />
                    <span className="text-success">Copied</span>
                  </>
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            <div className="flex items-start gap-3.5 sm:gap-4">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Location</h3>
                <p className="text-sm sm:text-base text-foreground-secondary">
                  {personalInfo.location}
                  <br />
                  <span className="text-xs sm:text-sm">{personalInfo.locationDetail}</span>
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-3 sm:mb-4">Connect with me</h3>
              <div className="flex flex-wrap items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-w-[44px] min-h-[44px] p-3 rounded-xl bg-surface hover:bg-surface-hover border border-border hover:border-primary text-foreground-secondary hover:text-primary transition-all flex items-center justify-center"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            <p className="text-xs sm:text-sm text-foreground-muted">
              Prefer direct chat? Tap Email, Phone, or WhatsApp above — or submit the form to send
              an instant notification.
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card p-5 sm:p-8 space-y-5 sm:space-y-6"
            onSubmit={handleSubmit}
          >
            {/* Hidden Honeypot against automated bots */}
            <input
              type="text"
              name="botcheck"
              value={form.botcheck}
              onChange={(event) =>
                setForm((current) => ({ ...current, botcheck: event.target.value }))
              }
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium mb-2">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={form.name}
                onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                placeholder="Enter your name"
                className="w-full min-h-[48px] px-4 py-3 text-base bg-surface border border-border rounded-lg text-foreground placeholder:text-foreground-muted focus:outline-none focus:border-primary transition-colors"
                required
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium mb-2">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={form.email}
                onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                placeholder="your@email.com"
                className="w-full min-h-[48px] px-4 py-3 text-base bg-surface border border-border rounded-lg text-foreground placeholder:text-foreground-muted focus:outline-none focus:border-primary transition-colors"
                required
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium mb-2">
                What do you want to talk about?
              </label>
              <textarea
                id="contact-message"
                value={form.message}
                onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
                placeholder="Research collaboration, projects, opportunities..."
                rows={4}
                className="w-full px-4 py-3 text-base bg-surface border border-border rounded-lg text-foreground placeholder:text-foreground-muted focus:outline-none focus:border-primary transition-colors resize-none"
                required
              />
            </div>

            <div
              className={`rounded-2xl border px-4 py-3 ${
                statusType === "success"
                  ? "border-success/40 bg-success/10 text-success"
                  : statusType === "error"
                    ? "border-error/40 bg-error/10 text-error"
                    : "border-border bg-surface/60 text-foreground-secondary"
              }`}
            >
              <p className="text-xs sm:text-sm" aria-live="polite">
                {statusMessage}
              </p>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full min-h-[48px] px-6 py-3 bg-primary hover:bg-primary-light disabled:opacity-60 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-all flex items-center justify-center gap-2 hover:scale-[1.02]"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Send Message
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
