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
              href: "#home"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "Process",
              href: "#process"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Free Demo",
            href: "#contact"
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
                  href: "#home"
                },
                {
                  text: "Services",
                  href: "#services"
                },
                {
                  text: "Pricing Packages",
                  href: "#pricing"
                },
                {
                  text: "Four-Step Process",
                  href: "#process"
                }
              ]
            },
            {
              title: "Packages",
              links: [
                {
                  text: "Starter ($495)",
                  href: "#pricing"
                },
                {
                  text: "Professional ($995)",
                  href: "#pricing"
                },
                {
                  text: "Premium ($1,995)",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "Request Free Demo",
                  href: "#contact"
                },
                {
                  text: "avelinodigitalcompany@gmail.com",
                  href: "mailto:avelinodigitalcompany@gmail.com"
                },
                {
                  text: "Client Reviews",
                  href: "#testimonial"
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
