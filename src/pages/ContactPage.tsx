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
import { Card, Hi, PageHero, Reveal, Section, Tray, btn } from "@/components/home/ui";

const labelCls = "mb-2 block text-[14px] font-medium text-foreground/80";
const fieldCls =
  "r-14 w-full border border-transparent bg-[#f4f4f7] px-4 text-[15px] text-foreground outline-none transition placeholder:text-foreground/35 focus:border-[hsl(246_76%_55%)] focus:bg-white focus:ring-4 focus:ring-[hsl(246_76%_55%/0.15)]";
const inputCls = `${fieldCls} h-12`;

const iconCls = "r-12 flex h-10 w-10 shrink-0 items-center justify-center bg-white/10 text-white";
const detailLabel = "text-[13px] font-medium text-white/55";
const detailValue = "mt-0.5 block text-[15px] font-medium leading-[23px] text-white";
const socialCls =
  "r-20 inline-flex h-9 items-center gap-2 border border-white/20 px-3.5 text-[13px] font-medium text-white transition hover:border-white/60";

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

      <Section label="Contact form and details" className="!pt-0">
        <Reveal>
          <Tray>
            <div className="grid grid-cols-1 items-stretch gap-2 md:gap-3 lg:grid-cols-[1.15fr_0.85fr]">
              {/* Form (posts to /api/contact) */}
              <Card className="relative min-w-0 overflow-hidden p-5 sm:p-7 md:p-10">
                <AnimatePresence mode="wait">
                  {status === "success" ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex h-full flex-col items-center justify-center py-14 text-center"
                      role="status"
                    >
                      <div className="keep-round mb-5 flex h-16 w-16 items-center justify-center bg-kola-soft text-kola">
                        <CheckCircle2 size={32} />
                      </div>
                      <h2 className="font-display text-[26px] font-medium leading-tight tracking-[-0.03em]">
                        We'll be in touch!
                      </h2>
                      <p className="mx-auto mb-8 mt-2 max-w-md text-[15px] leading-[23px] text-foreground/60">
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
                      <div>
                        <h2 className="font-display text-[26px] font-medium leading-tight tracking-[-0.03em] md:text-[30px]">
                          Start a project
                        </h2>
                        <p className="mt-2 text-[15px] leading-[23px] text-foreground/60">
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
                        className={`${btn.primary} w-full disabled:cursor-not-allowed disabled:opacity-50`}
                      >
                        {status === "loading" ? "Sending..." : "Send Message"}
                        <Send size={15} />
                      </button>

                      {status === "error" && (
                        <p role="alert" className="text-center text-[14px] text-red-500">
                          Something went wrong while sending your message. Please try again or email us directly.
                        </p>
                      )}
                    </motion.form>
                  )}
                </AnimatePresence>
              </Card>

              {/* Direct details */}
              <div className="r-20 kola-panel flex min-w-0 flex-col p-6 text-white sm:p-7 md:p-10">
                <h2 className="font-display text-[26px] font-medium leading-tight tracking-[-0.03em] md:text-[30px]">
                  Direct Information
                </h2>
                <p className="r-20 mt-4 inline-flex items-center gap-2 self-start bg-white/10 px-3 py-1.5 text-[12px] font-medium leading-none text-white/80">
                  <span className="keep-round h-1.5 w-1.5 bg-white" aria-hidden="true" />
                  Response within 3–4 hours
                </p>

                <ul className="mt-8 space-y-6">
                  <li className="flex items-start gap-3.5">
                    <span className={iconCls} aria-hidden="true">
                      <Mail size={17} />
                    </span>
                    <div className="min-w-0">
                      <p className={detailLabel}>Email Us</p>
                      <a
                        href="mailto:business@kolacommunications.com"
                        className={`${detailValue} break-words hover:underline`}
                      >
                        business@kolacommunications.com
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className={iconCls} aria-hidden="true">
                      <Phone size={17} />
                    </span>
                    <div className="min-w-0">
                      <p className={detailLabel}>Call / WhatsApp</p>
                      <a href="tel:+918928984774" className={`${detailValue} hover:underline`}>
                        +91-8928984774
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className={iconCls} aria-hidden="true">
                      <Clock size={17} />
                    </span>
                    <div className="min-w-0">
                      <p className={detailLabel}>Business Hours</p>
                      <p className={detailValue}>Mon – Fri: 9:30 AM – 9:00 PM IST</p>
                      <p className="mt-1 text-[13px] leading-[20px] text-white/55">
                        (Flexible timezone coverage for US, UK, Australia & UAE)
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className={iconCls} aria-hidden="true">
                      <MapPin size={17} />
                    </span>
                    <div className="min-w-0">
                      <p className={detailLabel}>Headquarters</p>
                      <p className={detailValue}>
                        23, 2nd Floor, Sharda Bhavan, Opposite Gala Provision Store, Fatak Road / Narayan Joshi Road,
                        Kandivali West, Mumbai – 400067, Maharashtra, India
                      </p>
                    </div>
                  </li>
                </ul>

                <div className="mt-auto flex flex-wrap items-center gap-3 pt-10">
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
          </Tray>
        </Reveal>
      </Section>

      <CTAFooter hideHeading />
    </div>
  );
};

export default ContactPage;
