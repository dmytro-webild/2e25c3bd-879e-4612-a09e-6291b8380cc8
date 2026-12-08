import { useState, useEffect, type FormEvent } from "react";
import BlurReveal from "@/components/kit/BlurReveal";
import { useSiteForm } from "@/components/kit/submitForm";

export default function BookAppointmentPage() {
  const [selectedPkg, setSelectedPkg] = useState("Professional ($995)");
  const [invalid, setInvalid] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const form = useSiteForm();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const pkg = params.get("package")?.toLowerCase();
      if (pkg === "starter") setSelectedPkg("Starter ($495)");
      else if (pkg === "professional") setSelectedPkg("Professional ($995)");
      else if (pkg === "premium") setSelectedPkg("Premium ($1,995)");
    }
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();

    if (!name || !/.+@.+\..+/.test(email) || !phone) {
      setInvalid(true);
      setErrorMessage("Please fill in your name, email address, and phone number.");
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
            15-Minute Strategy Call · Clear Quote · No Sales Pressure
          </BlurReveal>
          <BlurReveal as="h1" words="Book Your Free Appointment" className="max-w-[22ch] text-balance text-[length:var(--text-h1)] font-light" />
          <BlurReveal as="p" delay={0.15} className="max-w-[36rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
            Schedule a direct consultation with Avelino Digital to review your business goals, design expectations, and website package options.
          </BlurReveal>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Info Side Panel */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-6 border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] p-[1.375rem] lg:p-8">
              <h2 className="text-[length:var(--text-h3)] font-light">What to Expect</h2>
              
              <ul className="flex flex-col gap-6 border-t border-border pt-6">
                <li className="flex items-start gap-4">
                  <p aria-hidden="true" className="whitespace-nowrap font-mono text-[length:var(--text-label)] text-accent pt-0.5">
                    [ 01 ]
                  </p>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-[length:var(--text-body)] font-medium text-foreground">1-on-1 Consultation</h3>
                    <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">Direct talk with our lead website designer to discuss your brand vision.</p>
                  </div>
                </li>

                <li className="flex items-start gap-4 border-t border-border/50 pt-5">
                  <p aria-hidden="true" className="whitespace-nowrap font-mono text-[length:var(--text-label)] text-accent pt-0.5">
                    [ 02 ]
                  </p>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-[length:var(--text-body)] font-medium text-foreground">Package Recommendations</h3>
                    <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">We determine whether Starter ($495), Pro ($995), or Premium ($1,995) best fits your needs.</p>
                  </div>
                </li>

                <li className="flex items-start gap-4 border-t border-border/50 pt-5">
                  <p aria-hidden="true" className="whitespace-nowrap font-mono text-[length:var(--text-label)] text-accent pt-0.5">
                    [ 03 ]
                  </p>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-[length:var(--text-body)] font-medium text-foreground">Transparent Timeline</h3>
                    <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">We establish exact delivery dates and milestone check-ins with zero hidden fees.</p>
                  </div>
                </li>
              </ul>

              <div className="border-t border-border pt-6 flex flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <p className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-[var(--label-tracking)]">Direct Phone</p>
                  <a href="tel:3054342127" className="text-[length:var(--text-small)] text-accent hover:underline transition-colors font-medium">
                    (305) 434-2127
                  </a>
                </div>
                <div className="flex flex-col gap-1">
                  <p className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-[var(--label-tracking)]">Direct Email</p>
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
                  <h2 className="text-[length:var(--text-h2)] font-light">Appointment Requested!</h2>
                  <p className="max-w-md text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
                    Thank you! We have received your appointment request. We will confirm your requested date & time slot via email shortly.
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
                    Return to Homepage
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {form.honeypot}

                  <div className="flex flex-col gap-2">
                    <h2 className="text-[length:var(--text-h3)] font-light">Schedule Your Consultation</h2>
                    <p className="text-[length:var(--text-small)] text-muted-foreground">Select your preferred date, time, and package below.</p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="book-name" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                        Your Full Name *
                      </label>
                      <input
                        id="book-name"
                        name="name"
                        type="text"
                        required
                        placeholder="John Doe"
                        className="h-[3.25rem] border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] px-[1.125rem] text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:border-accent focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:outline-none rounded-none"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="book-phone" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                        Phone Number *
                      </label>
                      <input
                        id="book-phone"
                        name="phone"
                        type="tel"
                        required
                        placeholder=""
                        className="h-[3.25rem] border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] px-[1.125rem] text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:border-accent focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:outline-none rounded-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="book-email" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                        Email Address *
                      </label>
                      <input
                        id="book-email"
                        name="email"
                        type="email"
                        required
                        placeholder=""
                        className="h-[3.25rem] border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] px-[1.125rem] text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:border-accent focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:outline-none rounded-none"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="book-business" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                        Business Name
                      </label>
                      <input
                        id="book-business"
                        name="business"
                        type="text"
                        placeholder="e.g. Apex Marketing"
                        className="h-[3.25rem] border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] px-[1.125rem] text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:border-accent focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:outline-none rounded-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="book-date" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                        Preferred Date
                      </label>
                      <input
                        id="book-date"
                        name="preferred_date"
                        type="date"
                        className="h-[3.25rem] border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] px-[1.125rem] text-[length:var(--text-body)] text-foreground focus:border-accent focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:outline-none rounded-none"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="book-time" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                        Preferred Time Slot
                      </label>
                      <select
                        id="book-time"
                        name="preferred_time"
                        className="h-[3.25rem] border border-border bg-[#080d1a] px-[1.125rem] text-[length:var(--text-body)] text-foreground focus:border-accent focus:outline-none rounded-none"
                      >
                        <option value="Morning (9:00 AM - 12:00 PM EST)" className="bg-[#080d1a] text-foreground">Morning (9:00 AM - 12:00 PM EST)</option>
                        <option value="Afternoon (12:00 PM - 4:00 PM EST)" className="bg-[#080d1a] text-foreground">Afternoon (12:00 PM - 4:00 PM EST)</option>
                        <option value="Evening (4:00 PM - 7:00 PM EST)" className="bg-[#080d1a] text-foreground">Evening (4:00 PM - 7:00 PM EST)</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="book-package" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                      Selected Package
                    </label>
                    <select
                      id="book-package"
                      name="package"
                      value={selectedPkg}
                      onChange={(e) => setSelectedPkg(e.target.value)}
                      className="h-[3.25rem] border border-border bg-[#080d1a] px-[1.125rem] text-[length:var(--text-body)] text-foreground focus:border-accent focus:outline-none rounded-none"
                    >
                      <option value="Starter ($495)" className="bg-[#080d1a] text-foreground">Starter Package — $495 (1–2 Pages)</option>
                      <option value="Professional ($995)" className="bg-[#080d1a] text-foreground">Professional Package — $995 (Recommended - Up to 5 Pages)</option>
                      <option value="Premium ($1,995)" className="bg-[#080d1a] text-foreground">Premium Package — $1,995 (Up to 10 Luxury Pages)</option>
                      <option value="Custom Consultation" className="bg-[#080d1a] text-foreground">Custom Enterprise Build / Not Sure</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="book-notes" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                      What would you like to discuss?
                    </label>
                    <textarea
                      id="book-notes"
                      name="notes"
                      rows={3}
                      placeholder="Tell us a little bit about your website goals, timeline, or current site..."
                      className="border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] p-[1.125rem] text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:border-accent focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:outline-none rounded-none resize-y min-h-[5rem]"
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
                    {form.sending ? "Confirming Appointment..." : "Confirm Appointment Booking"}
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
