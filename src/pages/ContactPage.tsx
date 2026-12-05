import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Instagram,
  Linkedin,
  ArrowUpRight,
  Send,
  CheckCircle2,
} from "lucide-react";

import CustomCursor from "@/components/CustomCursor";
import CTAFooter from "@/components/CTAFooter";
import { Chip, Hi, PageHero, Reveal, Section, btn, line } from "@/components/home/ui";

const labelCls = "mb-2 block text-[14px] font-medium text-foreground/80";
const fieldCls =
  "r-14 w-full border border-foreground/[0.12] bg-foreground/[0.04] px-4 text-[16px] text-foreground outline-none transition placeholder:text-foreground/35 hover:border-foreground/25 focus:border-[hsl(246_76%_55%)] focus:bg-white focus:ring-4 focus:ring-[hsl(246_76%_55%/0.15)] md:text-[15px]";
const inputCls = `${fieldCls} h-12`;

const detailRow = `flex items-start gap-4 border-b ${line} py-6`;
const iconCls = "mt-0.5 shrink-0 text-kola";
const detailLabel = "text-[12px] font-semibold uppercase tracking-[0.1em] text-foreground/55";
const detailValue = "mt-1.5 block text-[16px] font-medium leading-[25px] text-foreground";
const socialCls =
  "r-20 inline-flex h-9 items-center gap-2 border border-foreground/15 px-3.5 text-[13px] font-medium text-foreground transition hover:border-foreground";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    companyName: "",
    message: "",
    website: "", // honeypot
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          companyName: formData.companyName,
          message: formData.message,
          website: formData.website,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to send message");
      }

      setStatus("success");
    } catch (error) {
      console.error("Submission error:", error);
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Helmet>
        <title>Contact Us | Kola Communications</title>
        <meta
          name="description"
          content="Get in touch with Kola Communications. Start a project or book a discovery call for web development, SEO, and performance marketing."
        />
        <link rel="canonical" href="https://kolacommunications.com/contact" />
      </Helmet>

      <CustomCursor />

      <PageHero
        chip="Let's collaborate"
        title={
          <>
            Let's build something <Hi>extraordinary together.</Hi>
          </>
        }
        intro="Whether you need a high-converting website, organic visibility that compounds over time, or a scalable paid acquisition strategy, our team is ready."
      />

      <Section label="Contact form and details" tone="white">
        <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr]">
              {/* Form (posts to /api/contact) */}
              <div className="relative min-w-0 lg:pr-16 xl:pr-20">
                <AnimatePresence mode="wait">
                  {status === "success" ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex h-full flex-col items-start justify-center py-6 text-left lg:py-14"
                      role="status"
                    >
                      <CheckCircle2 size={44} strokeWidth={1.5} className="mb-6 text-kola" aria-hidden="true" />
                      <h2 className="font-display text-[32px] font-medium leading-tight tracking-[-0.04em] md:text-[40px]">
                        We'll be in touch!
                      </h2>
                      <p className="mb-8 mt-3 max-w-md text-[16px] leading-[26px] text-foreground/65">
                        Thanks for reaching out to Kola Communications. We've received your message and will respond within 24 hours.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setStatus("idle");
                          setFormData({
                            fullName: "",
                            email: "",
                            companyName: "",
                            message: "",
                            website: "",
                          });
                        }}
                        className={btn.outline}
                      >
                        Send Another Message
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-5"
                    >
                      <div className="pb-3">
                        <h2 className="font-display text-[30px] font-medium leading-tight tracking-[-0.04em] md:text-[40px]">
                          Start a project
                        </h2>
                        <p className="mt-3 text-[16px] leading-[26px] text-foreground/65">
                          Tell us about your timeline, goals, and project scope.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        {/* Full Name */}
                        <div>
                          <label htmlFor="contact-fullName" className={labelCls}>
                            Your Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            id="contact-fullName"
                            required
                            type="text"
                            name="fullName"
                            autoComplete="name"
                            maxLength={100}
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="Jane Smith"
                            className={inputCls}
                          />
                        </div>

                        {/* Email Address */}
                        <div>
                          <label htmlFor="contact-email" className={labelCls}>
                            Email Address <span className="text-red-500">*</span>
                          </label>
                          <input
                            id="contact-email"
                            required
                            type="email"
                            name="email"
                            autoComplete="email"
                            maxLength={254}
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="jane@company.com"
                            className={inputCls}
                          />
                        </div>
                      </div>

                      {/* Company / Brand */}
                      <div>
                        <label htmlFor="contact-companyName" className={labelCls}>
                          Company / Brand
                        </label>
                        <input
                          id="contact-companyName"
                          type="text"
                          name="companyName"
                          autoComplete="organization"
                          maxLength={150}
                          value={formData.companyName}
                          onChange={handleChange}
                          placeholder="Acme Inc."
                          className={inputCls}
                        />
                      </div>

                      {/* Project Message */}
                      <div>
                        <label htmlFor="contact-message" className={labelCls}>
                          Tell us about your project <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          id="contact-message"
                          required
                          rows={5}
                          name="message"
                          maxLength={5000}
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="What are your goals, timeline, and current challenges?"
                          className={`${fieldCls} resize-none py-3 leading-[23px]`}
                        />
                      </div>

                      {/* Honeypot: hidden from people, bots fill it in and get silently dropped */}
                      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
                        <label>
                          Website
                          <input type="text" name="website" tabIndex={-1} autoComplete="off" value={formData.website} onChange={handleChange} />
                        </label>
                      </div>

                      <button
                        type="submit"
                        disabled={status === "loading"}
                        className={`${btn.primary} w-full sm:w-auto sm:min-w-[220px] disabled:cursor-not-allowed disabled:opacity-50`}
                      >
                        {status === "loading" ? "Sending..." : "Send Message"}
                        <Send size={15} />
                      </button>

                      {status === "error" && (
                        <p role="alert" className="text-[14px] text-red-500">
                          Something went wrong while sending your message. Please try again or email us directly.
                        </p>
                      )}
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>

              {/* Direct details */}
              <div className={`mt-14 min-w-0 border-t ${line} pt-12 lg:mt-0 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0 xl:pl-20`}>
                <Chip>Response within 3–4 hours</Chip>
                <h2 className="mt-5 font-display text-[30px] font-medium leading-tight tracking-[-0.04em] md:text-[40px]">
                  Direct Information
                </h2>

                <ul className={`mt-8 border-t ${line}`}>
                  <li className={detailRow}>
                    <Mail size={20} strokeWidth={1.7} className={iconCls} aria-hidden="true" />
                    <div className="min-w-0">
                      <p className={detailLabel}>Email Us</p>
                      <a
                        href="mailto:business@kolacommunications.com"
                        className={`${detailValue} break-words hover:text-kola`}
                      >
                        business@kolacommunications.com
                      </a>
                    </div>
                  </li>

                  <li className={detailRow}>
                    <Phone size={20} strokeWidth={1.7} className={iconCls} aria-hidden="true" />
                    <div className="min-w-0">
                      <p className={detailLabel}>Call / WhatsApp</p>
                      <a href="tel:+918928984774" className={`${detailValue} hover:text-kola`}>
                        +91-8928984774
                      </a>
                    </div>
                  </li>

                  <li className={detailRow}>
                    <Clock size={20} strokeWidth={1.7} className={iconCls} aria-hidden="true" />
                    <div className="min-w-0">
                      <p className={detailLabel}>Business Hours</p>
                      <p className={detailValue}>Mon – Fri: 9:30 AM – 9:00 PM IST</p>
                      <p className="mt-1 text-[14px] leading-[21px] text-foreground/60">
                        (Flexible timezone coverage for US, UK, Australia & UAE)
                      </p>
                    </div>
                  </li>

                  <li className={detailRow}>
                    <MapPin size={20} strokeWidth={1.7} className={iconCls} aria-hidden="true" />
                    <div className="min-w-0">
                      <p className={detailLabel}>Headquarters</p>
                      <p className={detailValue}>
                        23, 2nd Floor, Sharda Bhavan, Opposite Gala Provision Store, Fatak Road / Narayan Joshi Road,
                        Kandivali West, Mumbai – 400067, Maharashtra, India
                      </p>
                    </div>
                  </li>
                </ul>

                <div className="flex flex-wrap items-center gap-2.5 pt-7">
                  <a
                    href="https://in.linkedin.com/company/kolacommunications"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={socialCls}
                  >
                    <Linkedin size={14} />
                    LinkedIn
                    <ArrowUpRight size={13} />
                  </a>
                  <a
                    href="https://www.instagram.com/p/DG5c5GTPtgh/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={socialCls}
                  >
                    <Instagram size={14} />
                    Instagram
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            </div>
        </Reveal>
      </Section>

      <CTAFooter hideHeading />
    </div>
  );
};

export default ContactPage;
