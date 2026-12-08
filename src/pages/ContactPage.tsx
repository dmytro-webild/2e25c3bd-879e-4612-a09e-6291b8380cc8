import { useState, type FormEvent } from "react";
import BlurReveal from "@/components/kit/BlurReveal";
import { useSiteForm } from "@/components/kit/submitForm";

export default function ContactPage() {
  const [invalid, setInvalid] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const form = useSiteForm();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !/.+@.+\..+/.test(email) || !message) {
      setInvalid(true);
      setErrorMessage("Please enter your name, a valid email address, and your message.");
      e.preventDefault();
      return;
    }

    setInvalid(false);
    setErrorMessage("");
    form.onSubmit(e);
  };

  return (
    <div data-drift="hero" className="relative pt-28 pb-[var(--section-space)] lg:pt-36 text-foreground">
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-10">
        {/* Header */}
        <div className="flex flex-col gap-4">
          <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent">
            Fast Response · 24-Hour Guarantee
          </BlurReveal>
          <BlurReveal as="h1" words="Contact Avelino Digital" className="max-w-[22ch] text-balance text-[length:var(--text-h1)] font-light" />
          <BlurReveal as="p" delay={0.15} className="max-w-[36rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
            Have questions about our custom website design packages or need custom features? Reach out directly and we will get back to you promptly.
          </BlurReveal>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Contact Information Sidebar */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-6 border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] p-[1.375rem] lg:p-8">
              <h2 className="text-[length:var(--text-h3)] font-light">Direct Contact Information</h2>
              
              <div className="flex flex-col gap-6 border-t border-border pt-6">
                <div className="flex items-start gap-4">
                  <p aria-hidden="true" className="whitespace-nowrap font-mono text-[length:var(--text-label)] text-accent pt-0.5">
                    [ 01 ]
                  </p>
                  <div className="flex flex-col gap-1">
                    <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Phone Support</p>
                    <a href="tel:3054342127" className="text-[length:var(--text-body)] text-accent hover:underline font-medium">
                      (305) 434-2127
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-t border-border/50 pt-5">
                  <p aria-hidden="true" className="whitespace-nowrap font-mono text-[length:var(--text-label)] text-accent pt-0.5">
                    [ 02 ]
                  </p>
                  <div className="flex flex-col gap-1">
                    <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Email Support</p>
                    <a href="mailto:avelinodigitalcompany@gmail.com" className="text-[length:var(--text-body)] text-accent hover:underline font-medium break-all">
                      avelinodigitalcompany@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-t border-border/50 pt-5">
                  <p aria-hidden="true" className="whitespace-nowrap font-mono text-[length:var(--text-label)] text-accent pt-0.5">
                    [ 03 ]
                  </p>
                  <div className="flex flex-col gap-1">
                    <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Response Guarantee</p>
                    <p className="text-[length:var(--text-body)] text-foreground font-medium">
                      Within 24 Hours
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-t border-border/50 pt-5">
                  <p aria-hidden="true" className="whitespace-nowrap font-mono text-[length:var(--text-label)] text-accent pt-0.5">
                    [ 04 ]
                  </p>
                  <div className="flex flex-col gap-1">
                    <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Operating Hours</p>
                    <p className="text-[length:var(--text-body)] text-foreground font-medium">
                      Monday – Saturday: 9:00 AM – 7:00 PM EST
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-border pt-6">
                <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Looking for immediate preview?</p>
                <a href="/free-demo" className="btn-primary mt-3 min-h-[3.25rem] justify-center">
                  Request Free Demo
                </a>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className="lg:col-span-7">
            <div className="border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] p-[1.375rem] lg:p-8">
              {form.sent ? (
                <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center border border-accent text-accent font-mono">
                    ✓
                  </div>
                  <h2 className="text-[length:var(--text-h2)] font-light">Message Sent!</h2>
                  <p className="max-w-md text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
                    Thank you for reaching out to Avelino Digital. We have received your message and will reply within 24 hours.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 mt-2">
                    <a href="tel:3054342127" className="text-[length:var(--text-small)] text-accent hover:underline font-medium">
                      Call Us: (305) 434-2127
                    </a>
                    <span className="hidden sm:inline text-muted-foreground">•</span>
                    <a href="mailto:avelinodigitalcompany@gmail.com" className="text-[length:var(--text-small)] text-accent hover:underline font-medium">
                      Email: avelinodigitalcompany@gmail.com
                    </a>
                  </div>
                  <a href="/" className="btn-primary mt-6">
                    Return Home
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {form.honeypot}

                  <div className="flex flex-col gap-2">
                    <h2 className="text-[length:var(--text-h3)] font-light">Send Us a Message</h2>
                    <p className="text-[length:var(--text-small)] text-muted-foreground">Fill in the form below and we will get back to you shortly.</p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="contact-name" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                        Your Full Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        placeholder="Jane Smith"
                        className="h-[3.25rem] border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] px-[1.125rem] text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:border-accent focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:outline-none rounded-none"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="contact-email" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        placeholder=""
                        className="h-[3.25rem] border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] px-[1.125rem] text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:border-accent focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:outline-none rounded-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="contact-phone" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                        Phone Number (Optional)
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        placeholder=""
                        className="h-[3.25rem] border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] px-[1.125rem] text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:border-accent focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:outline-none rounded-none"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="contact-subject" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                        Subject
                      </label>
                      <select
                        id="contact-subject"
                        name="subject"
                        className="h-[3.25rem] border border-border bg-[#080d1a] px-[1.125rem] text-[length:var(--text-body)] text-foreground focus:border-accent focus:outline-none rounded-none"
                      >
                        <option value="General Inquiry" className="bg-[#080d1a] text-foreground">General Inquiry</option>
                        <option value="Start a Project" className="bg-[#080d1a] text-foreground">Start a Website Project</option>
                        <option value="Free Demo Questions" className="bg-[#080d1a] text-foreground">Free Demo Questions</option>
                        <option value="Support / Existing Client" className="bg-[#080d1a] text-foreground">Support / Existing Client</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact-message" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                      Your Message *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      placeholder="How can we help elevate your business online?"
                      className="border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] p-[1.125rem] text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:border-accent focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:outline-none rounded-none resize-y min-h-[6rem]"
                    />
                  </div>

                  {invalid && (
                    <p className="text-[length:var(--text-small)] text-accent font-medium">
                      {errorMessage}
                    </p>
                  )}

                  {form.failed && (
                    <p className="text-[length:var(--text-small)] text-accent font-medium">
                      {form.error || "Submission failed. Please check your connection and try again."}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={form.sending}
                    className="btn-primary min-h-[3.25rem] mt-2 justify-center text-center text-[length:var(--text-body)]"
                  >
                    {form.sending ? "Sending Message..." : "Send Message"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
