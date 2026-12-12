import { useState, type ReactNode } from "react";
import ContactForm from "@/components/ContactForm";
import { Arrow, CtaPanel, btn } from "@/components/home/ui";

/* Dark closing panel for the project pages. Opens the contact form;
   pass onStart when the page already has its own form. */
const ProjectCTA = ({
  chip = "Start a project",
  title = "Let's build something that works for you.",
  text = "Tell us about your business, your goals and your timeline. We'll come back with a clear plan, not a sales pitch.",
  buttonLabel = "Start a project",
  onStart,
  children,
}: {
  chip?: string;
  title?: ReactNode;
  text?: ReactNode;
  buttonLabel?: string;
  onStart?: () => void;
  children?: ReactNode;
}) => {
  const [formOpen, setFormOpen] = useState(false);

  return (
    <>
      {!onStart && (
        <ContactForm open={formOpen} onClose={() => setFormOpen(false)} prefillService="Project Page CTA" />
      )}
      <CtaPanel chip={chip} title={title} text={text}>
        <button type="button" onClick={onStart ?? (() => setFormOpen(true))} className={btn.light}>
          {buttonLabel}
          <Arrow />
        </button>
        {children}
      </CtaPanel>
    </>
  );
};

export default ProjectCTA;
