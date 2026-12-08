import { useState, type FormEvent } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Phone, Mail } from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactInlineFieldProps = {
  title?: string;
  subtitle?: string;
  namePlaceholder?: string;
  emailPlaceholder?: string;
  buttonText?: string;
  successText?: string;
  errorText?: string;
  sendingText?: string;
  sendErrorText?: string;
  phone?: string;
  email?: string;
  onSubmit?: (data: { name: string; email: string }) => void;
  ariaLabel?: string;
  className?: string;
};

const STAR = "M11 2v18M2 11h18M4.6 4.6l12.8 12.8M17.4 4.6 4.6 17.4";

const ContactInlineField = ({
  title = "Contact Us",
  subtitle = "Have questions or want a free demo? Call, email, or send us a message directly below.",
  namePlaceholder = "Name",
  emailPlaceholder = "Email",
  buttonText = "Request demo",
  successText = "Thanks, we will write back within 24 hours.",
  errorText = "Add an email address so we can reply.",
  sendingText = "Sending...",
  sendErrorText = "Not sent, please try again or call (305) 434-2127",
  phone = "(305) 434-2127",
  email = "avelinodigitalcompany@gmail.com",
  onSubmit,
  ariaLabel,
  className,
}: ContactInlineFieldProps) => {
  const [invalid, setInvalid] = useState(false);
  const form = useSiteForm((fields) => onSubmit?.({ name: (fields.name ?? "").trim(), email: (fields.email ?? "").trim() }));

  const submit = (event: FormEvent<HTMLFormElement>) => {
    const emailValue = String(new FormData(event.currentTarget).get("email") ?? "").trim();
    const ok = /.+@.+\..+/.test(emailValue);
    setInvalid(!ok);
    if (ok) form.onSubmit(event);
    else event.preventDefault();
  };

  const cleanPhone = phone.replace(/[^0-9+]/g, "");

  return (
    <section id="contact" data-drift="hero" aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)]", className)}>
      <div className="kit-card mx-auto flex w-[var(--container)] flex-col items-center gap-[clamp(1.5rem,2.5vw,2.5rem)] p-[1.375rem] text-center lg:p-10">
        <svg viewBox="0 0 22 22" aria-hidden="true" className="size-[1.125rem] text-accent">
          <path d={STAR} stroke="currentColor" strokeWidth="1.4" fill="none" />
        </svg>

        <div className="flex flex-col items-center gap-3">
          <BlurReveal as="h2" words={title} delay={0.05} className="max-w-[22ch] text-balance text-[length:var(--text-h1)] font-light" />
          {subtitle && (
            <BlurReveal as="p" delay={0.15} className="max-w-[36rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
              {subtitle}
            </BlurReveal>
          )}
        </div>

        {/* Direct Contact Links */}
        <BlurReveal delay={0.2} className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-[35rem]">
          <a
            href={`tel:${cleanPhone}`}
            className="flex items-center gap-4 border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] p-4 text-left transition-colors hover:border-accent hover:bg-[color-mix(in_srgb,var(--foreground)_6%,transparent)] group"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-border text-accent group-hover:border-accent group-hover:bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] transition-colors">
              <Phone className="h-4 w-4" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Phone</span>
              <span className="text-[length:var(--text-body)] font-medium text-foreground group-hover:text-accent transition-colors truncate">{phone}</span>
            </div>
          </a>

          <a
            href={`mailto:${email}`}
            className="flex items-center gap-4 border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] p-4 text-left transition-colors hover:border-accent hover:bg-[color-mix(in_srgb,var(--foreground)_6%,transparent)] group"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-border text-accent group-hover:border-accent group-hover:bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] transition-colors">
              <Mail className="h-4 w-4" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Email</span>
              <span className="text-[length:var(--text-body)] font-medium text-foreground group-hover:text-accent transition-colors truncate">{email}</span>
            </div>
          </a>
        </BlurReveal>

        {/* Form Submission */}
        <BlurReveal as="form" delay={0.25} onSubmit={submit} className="flex w-full max-w-[35rem] flex-col border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] lg:flex-row">
          {form.honeypot}
          <input
            name="name"
            placeholder={namePlaceholder}
            aria-label={namePlaceholder}
            autoComplete="name"
            className="h-[3.25rem] min-w-0 shrink-0 lg:flex-1 border-b border-border bg-transparent px-[1.125rem] text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:outline-none lg:border-r lg:border-b-0"
          />
          <input
            name="email"
            type="email"
            placeholder={emailPlaceholder}
            aria-label={emailPlaceholder}
            autoComplete="email"
            className="h-[3.25rem] min-w-0 shrink-0 lg:flex-1 border-b border-border bg-transparent px-[1.125rem] text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:outline-none lg:border-r lg:border-b-0"
          />
          <button type="submit" disabled={form.sent || form.sending} className="btn-primary min-h-[3.25rem] shrink-0 justify-center">
            {form.sending ? sendingText : buttonText}
          </button>
        </BlurReveal>

        <p role="status" className="min-h-6 text-[length:var(--text-small)] font-medium text-accent">
          {invalid ? errorText : form.sent ? successText : form.failed ? sendErrorText : ""}
        </p>
      </div>
    </section>
  );
};

export default ContactInlineField;

