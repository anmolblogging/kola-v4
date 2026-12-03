"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, CheckCircle2 } from "lucide-react";

interface ContactFormProps {
  open: boolean;
  onClose: () => void;
  prefillService?: string;
}

const fields = [
  { name: "name",    label: "Your Name",                  type: "text",     placeholder: "Jane Smith",               required: true,  maxLength: 100  },
  { name: "email",   label: "Email Address",              type: "email",    placeholder: "jane@company.com",         required: true,  maxLength: 254  },
  { name: "company", label: "Company / Brand",            type: "text",     placeholder: "Acme Inc.",                required: false, maxLength: 150  },
  { name: "message", label: "Tell us about your project", type: "textarea", placeholder: "Goals, timeline, budget…", required: true,  maxLength: 5000 },
];

const useIsDesktop = () => {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 768 : false
  );
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return isDesktop;
};

const ContactForm: React.FC<ContactFormProps> = ({ open, onClose, prefillService = "" }) => {
  const [values, setValues] = useState({ name: "", email: "", company: "", message: "", website: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const isDesktop = useIsDesktop();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const handleSubmit = async () => {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName:    values.name,
          email:       values.email,
          companyName: values.company,
          message:     values.message,
          website:     values.website, // honeypot
        }),
      });

      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setStatus("idle");
      setValues({ name: "", email: "", company: "", message: "", website: "" });
    }, 300);
  };

  const innerContent = (
    <FormInner
      status={status}
      values={values}
      handleChange={handleChange}
      handleClose={handleClose}
      handleSubmit={handleSubmit}
    />
  );

  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            style={{
              position: "fixed",
              inset: 0,
              backgroundColor: "rgba(0,0,0,0.45)",
              backdropFilter: "blur(4px)",
              WebkitBackdropFilter: "blur(4px)",
              zIndex: 9998,
            }}
          />

          {!isDesktop && (
            <motion.div
              key="mobile-sheet"
              role="dialog"
              aria-modal="true"
              aria-label="Start a project"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="r-28 bg-white text-foreground"
              style={{
                position: "fixed",
                bottom: 8,
                left: 8,
                right: 8,
                zIndex: 9999,
                boxShadow: "0 24px 64px rgba(16,16,24,0.22)",
                overflow: "hidden",
              }}
            >
              {innerContent}
            </motion.div>
          )}

          {isDesktop && (
            <div
              style={{
                position: "fixed",
                inset: 0,
                zIndex: 9999,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 16,
                pointerEvents: "none",
              }}
            >
              <motion.div
                key="desktop-modal"
                role="dialog"
                aria-modal="true"
                aria-label="Start a project"
                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 8 }}
                transition={{ type: "spring", stiffness: 300, damping: 28 }}
                className="r-28 bg-white text-foreground"
                style={{
                  width: 520,
                  maxWidth: "100%",
                  boxShadow: "0 24px 64px rgba(16,16,24,0.22)",
                  pointerEvents: "auto",
                  overflow: "hidden",
                }}
              >
                {innerContent}
              </motion.div>
            </div>
          )}
        </>
      )}
    </AnimatePresence>,
    document.body
  );
};

type InnerProps = {
  status: string;
  values: Record<string, string>;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  handleClose: () => void;
  handleSubmit: () => void;
};

const labelCls = "mb-2 block text-[14px] font-medium text-foreground/80";
const fieldCls =
  "r-14 w-full border border-transparent bg-[#f4f4f7] px-4 text-[15px] text-foreground outline-none transition placeholder:text-foreground/35 focus:border-[hsl(246_76%_55%)] focus:bg-white focus:ring-4 focus:ring-[hsl(246_76%_55%/0.15)]";
const primaryBtn =
  "r-14 inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap bg-kola px-5 text-[15px] font-medium text-white shadow-[0_8px_20px_-8px_hsl(246_76%_55%/0.7)] transition-all duration-300 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50";

const FormInner: React.FC<InnerProps> = ({ status, values, handleChange, handleClose, handleSubmit }) => (
  <div data-lenis-prevent className="max-h-[calc(100dvh-16px)] overflow-y-auto overscroll-contain md:max-h-[calc(100dvh-32px)]">
    <AnimatePresence mode="wait">
      {status === "success" ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center justify-center px-6 py-14 text-center md:px-8"
          role="status"
        >
          <div className="keep-round mb-5 flex h-16 w-16 items-center justify-center bg-kola-soft text-kola">
            <CheckCircle2 size={32} />
          </div>
          <h3 className="font-display text-[24px] font-medium leading-tight tracking-[-0.03em]">We'll be in touch!</h3>
          <p className="mb-7 mt-2 max-w-[36ch] text-[15px] leading-[23px] text-foreground/60">
            Thanks for reaching out. We'll respond within one business day.
          </p>
          <button
            type="button"
            onClick={handleClose}
            className="r-14 inline-flex h-12 items-center justify-center bg-white px-6 text-[15px] font-medium text-foreground card-shadow transition hover:shadow-[0_8px_24px_-10px_rgba(16,16,24,0.25)]"
          >
            Close
          </button>
        </motion.div>
      ) : (
        <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="flex items-start justify-between gap-4 px-5 pt-5 md:px-8 md:pt-8">
            <div>
              <p className="font-display text-[24px] font-medium leading-tight tracking-[-0.03em] md:text-[28px]">
                Start a project
              </p>
              <p className="mt-1 text-[14px] text-foreground/55">Kola Communications</p>
            </div>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close"
              className="keep-round flex h-10 w-10 shrink-0 items-center justify-center bg-[#f4f4f7] text-foreground transition hover:bg-black/10"
            >
              <X size={18} />
            </button>
          </div>

          <div className="relative space-y-4 px-5 py-5 md:px-8 md:py-6">
            {fields.map((field) => (
              <div key={field.name}>
                <label htmlFor={`popup-${field.name}`} className={labelCls}>
                  {field.label}
                </label>
                {field.type === "textarea" ? (
                  <textarea
                    id={`popup-${field.name}`}
                    name={field.name}
                    value={values[field.name]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    rows={3}
                    maxLength={field.maxLength}
                    className={`${fieldCls} resize-none py-3 leading-[23px]`}
                  />
                ) : (
                  <input
                    id={`popup-${field.name}`}
                    type={field.type}
                    name={field.name}
                    value={values[field.name]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    maxLength={field.maxLength}
                    className={`${fieldCls} h-12`}
                  />
                )}
              </div>
            ))}
            {/* Honeypot: hidden from people, bots fill it in and get silently dropped */}
            <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
              <label>
                Website
                <input type="text" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={handleChange} />
              </label>
            </div>
          </div>

          <div className="px-5 pb-5 md:px-8 md:pb-8">
            <button type="button" onClick={handleSubmit} disabled={status === "loading"} className={primaryBtn}>
              {status === "loading" ? "Sending…" : <> Send Message <Send size={15} /> </>}
            </button>
            {status === "error" && (
              <p role="alert" className="mt-3 text-center text-[14px] text-red-500">
                Something went wrong. Please try again.
              </p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

export default ContactForm;
