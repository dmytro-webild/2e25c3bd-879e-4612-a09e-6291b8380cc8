import { useState, type FormEvent } from "react";
import BlurReveal from "@/components/kit/BlurReveal";
import { useSiteForm } from "@/components/kit/submitForm";

export default function FreeDemoPage() {
  const [invalid, setInvalid] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const form = useSiteForm();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const business = String(formData.get("business") ?? "").trim();

    if (!name || !business || !/.+@.+\..+/.test(email)) {
      setInvalid(true);
      setErrorMessage("Please enter your name, business name, and a valid email address.");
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
            100% Free · Zero Commitment · No Credit Card Required
          </BlurReveal>
          <BlurReveal as="h1" words="Request Your Free Custom Website Demo" className="max-w-[22ch] text-balance text-[length:var(--text-h1)] font-light" />
          <BlurReveal as="p" delay={0.15} className="max-w-[36rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
            See your personalized custom website layout before spending a dollar. We build a live, tailored preview with your branding and content.
          </BlurReveal>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Trust Highlights */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-6 border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] p-[1.375rem] lg:p-8">
              <h2 className="text-[length:var(--text-h3)] font-light">Why Avelino Digital Demos?</h2>
              
              <ul className="flex flex-col gap-6 border-t border-border pt-6">
                <li className="flex items-start gap-4">
                  <p aria-hidden="true" className="whitespace-nowrap font-mono text-[length:var(--text-label)] text-accent pt-0.5">
                    [ 01 ]
                  </p>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-[length:var(--text-body)] font-medium text-foreground">No Stock Placeholders</h3>
                    <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">We create a live preview with real layout structure tailored to your specific industry.</p>
                  </div>
                </li>

                <li className="flex items-start gap-4 border-t border-border/50 pt-5">
                  <p aria-hidden="true" className="whitespace-nowrap font-mono text-[length:var(--text-label)] text-accent pt-0.5">
                    [ 02 ]
                  </p>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-[length:var(--text-body)] font-medium text-foreground">24 to 48-Hour Turnaround</h3>
                    <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">Receive your personalized demo link directly in your inbox within two business days.</p>
                  </div>
                </li>

                <li className="flex items-start gap-4 border-t border-border/50 pt-5">
                  <p aria-hidden="true" className="whitespace-nowrap font-mono text-[length:var(--text-label)] text-accent pt-0.5">
                    [ 03 ]
                  </p>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-[length:var(--text-body)] font-medium text-foreground">Zero Obligation</h3>
                    <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">If you like what you see, pick a package ($495, $995, or $1,995) to launch. If not, walk away cleanly.</p>
                  </div>
                </li>
              </ul>

              <div className="border-t border-border pt-6 flex flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Direct Phone Support</p>
                  <a href="tel:3054342127" className="text-[length:var(--text-small)] text-accent hover:underline transition-colors font-medium">
                    (305) 434-2127
                  </a>
                </div>
                <div className="flex flex-col gap-1">
                  <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Direct Email Support</p>
                  <a href="mailto:avelinodigitalcompany@gmail.com" className="text-[length:var(--text-small)] text-accent hover:underline transition-colors font-medium break-all">
                    avelinodigitalcompany@gmail.com
                  </a>
                </div>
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
                  <h2 className="text-[length:var(--text-h2)] font-light">Free Demo Requested!</h2>
                  <p className="max-w-md text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
                    Thank you! We have received your project details. Our team is preparing your custom demo and will email you within 24-48 hours.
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
                  <a href="/#services" className="btn-primary mt-6">
                    Explore Our Services
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {form.honeypot}
                  
                  <div className="flex flex-col gap-2">
                    <h2 className="text-[length:var(--text-h3)] font-light">Enter Your Project Details</h2>
                    <p className="text-[length:var(--text-small)] text-muted-foreground">Fill out the form below to claim your free website preview.</p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="demo-name" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                        Your Full Name *
                      </label>
                      <input
                        id="demo-name"
                        name="name"
                        type="text"
                        required
                        placeholder="e.g. Alex Morgan"
                        className="h-[3.25rem] border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] px-[1.125rem] text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:border-accent focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:outline-none rounded-none"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="demo-business" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                        Business / Company Name *
                      </label>
                      <input
                        id="demo-business"
                        name="business"
                        type="text"
                        required
                        placeholder="e.g. Apex Law Firm"
                        className="h-[3.25rem] border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] px-[1.125rem] text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:border-accent focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:outline-none rounded-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="demo-email" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                        Email Address *
                      </label>
                      <input
                        id="demo-email"
                        name="email"
                        type="email"
                        required
                        placeholder=""
                        className="h-[3.25rem] border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] px-[1.125rem] text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:border-accent focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:outline-none rounded-none"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="demo-phone" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                        Phone Number (Optional)
                      </label>
                      <input
                        id="demo-phone"
                        name="phone"
                        type="tel"
                        placeholder=""
                        className="h-[3.25rem] border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] px-[1.125rem] text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:border-accent focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:outline-none rounded-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="demo-website" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                        Current Website (If Any)
                      </label>
                      <input
                        id="demo-website"
                        name="website"
                        type="url"
                        placeholder="https://mycurrentsite.com"
                        className="h-[3.25rem] border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] px-[1.125rem] text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:border-accent focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:outline-none rounded-none"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="demo-package" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                        Target Package Interest
                      </label>
                      <select
                        id="demo-package"
                        name="package_interest"
                        className="h-[3.25rem] border border-border bg-[#080d1a] px-[1.125rem] text-[length:var(--text-body)] text-foreground focus:border-accent focus:outline-none rounded-none"
                      >
                        <option value="Starter ($495)" className="bg-[#080d1a] text-foreground">Starter ($495)</option>
                        <option value="Professional ($995)" className="bg-[#080d1a] text-foreground">Professional ($995 - Recommended)</option>
                        <option value="Premium ($1,995)" className="bg-[#080d1a] text-foreground">Premium ($1,995)</option>
                        <option value="Undecided" className="bg-[#080d1a] text-foreground">Undecided / Not Sure Yet</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="demo-details" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                      Tell us about your project & requirements
                    </label>
                    <textarea
                      id="demo-details"
                      name="details"
                      rows={4}
                      placeholder="What services do you offer? Any specific colors, features, or competitor sites you like?"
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
                    {form.sending ? "Preparing Your Demo Request..." : "Claim Free Website Demo"}
                  </button>

                  <p className="text-[length:var(--text-small)] text-center text-muted-foreground">
                    By submitting, you agree to receive your free custom demo via email. No spam, ever.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
