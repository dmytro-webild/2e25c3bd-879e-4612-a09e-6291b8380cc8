import { Outlet } from "react-router-dom";
import NavbarDrift from "@/components/navbars/NavbarDrift";
import FooterDrift from "@/components/sections/footer/FooterDrift";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarDrift
          brand="Avelino Digital"
          navItems={[
            {
              name: "Home",
              href: "/#home"
            },
            {
              name: "Services",
              href: "/#services"
            },
            {
              name: "Process",
              href: "/#process"
            },
            {
              name: "Packages",
              href: "/#pricing"
            },
            {
              name: "Connect",
              href: "/#contact"
            }
          ]}
          primaryButton={{
            text: "Free Demo",
            href: "/free-demo"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterDrift
          brand="Avelino Digital"
          note="Extraordinary, custom-built websites for small and growing businesses with clear one-time pricing and zero recurring agency fees."
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Home",
                  href: "/#home"
                },
                {
                  text: "Services",
                  href: "/#services"
                },
                {
                  text: "Pricing Packages",
                  href: "/#pricing"
                },
                {
                  text: "Four-Step Process",
                  href: "/#process"
                },
                {
                  text: "FAQ",
                  href: "/#faq"
                }
              ]
            },
            {
              title: "Packages",
              links: [
                {
                  text: "Starter ($495)",
                  href: "/book-appointment?package=starter"
                },
                {
                  text: "Professional ($995)",
                  href: "/book-appointment?package=professional"
                },
                {
                  text: "Premium ($1,995)",
                  href: "/book-appointment?package=premium"
                },
                {
                  text: "Book Appointment",
                  href: "/book-appointment"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "Request Free Demo",
                  href: "/free-demo"
                },
                {
                  text: "Contact Us",
                  href: "/contact"
                },
                {
                  text: "(305) 434-2127",
                  href: "tel:3054342127"
                },
                {
                  text: "avelinodigitalcompany@gmail.com",
                  href: "mailto:avelinodigitalcompany@gmail.com"
                },
                {
                  text: "Client Reviews",
                  href: "/#testimonial"
                }
              ]
            }
          ]}
          copyright="© 2026 Avelino Digital. All rights reserved."
        />
      </footer>
    </div>
  );
}
