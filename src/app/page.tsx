"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MaterialIcon } from "@/components/landing/MaterialIcon";
import { StatusCheckPanel } from "@/components/landing/StatusCheckPanel";

const HERO_IMAGE = "/images/hero-healthcare-team.png";

const MAP_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDRNg2ZKVoSS-OJUeFuyyjWnT6rIGyPmwAhEIlrIrIRfVcpc__XZh09oteuXBMqf7l9il0ZLSbITTfHlAqZRmQ-1CpRGEyTP8O7Jzj7fIHC7tk7ccTcCYr1hNsiII4j3cY0XM_tm8r0CFZXZ1AWNuirGhrG94KcWJStLYpVimIf4OIvo5XwFEl-UCy0FKpKGcLKlL9OFjki4r-OZEhO_No416_XV7kf2JAbVOGWxe6_r-oh-6rOjUlVyeo_7zYmKVXiQ0bJoOPdbNw";

const MOH_LOGO =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuC9n0Eospyfs3kHwnNp7v6XI5YGtCpfIhfUq2RTV9stTBc1lzDA5poOgtTZ9ZiUPHvv6sY0afzk9tRFehj0i4VjLy3pyxkPZJuYoULoUSd1IvzPPwZFdZDLJRj18n6AjAQmD4deorhr7GhfxKGk3RqJnr9U29hBBdRHYW9E0QE38EllKZioFIEeMZ9cUKX3Edr7cQZnFu1a7KcW1xwvy7p4dy2i0UsqMI9xPHOclu7yalkexS8KOtl2vhlUUD7yDOL024-Qk16xgYE";

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function LandingPage() {
  const [navShadow, setNavShadow] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setNavShadow(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#top", onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
    { label: "Services", href: "#features", onClick: () => scrollToId("features") },
    { label: "Verification", href: "#status-check", onClick: () => scrollToId("status-check") },
    { label: "Help", href: "#footer", onClick: () => scrollToId("footer") },
  ];

  return (
    <div id="top" className="min-h-screen bg-surface text-on-surface">
      {/* TopNavBar */}
      <nav
        className={`fixed left-0 top-0 z-[100] flex h-16 w-full items-center justify-between border-b border-outline-variant bg-surface-container-lowest px-md transition-shadow md:px-xl ${
          navShadow ? "shadow-md" : ""
        }`}
      >
        <div className="flex items-center gap-sm md:gap-md">
          <span className="text-headline-sm font-bold text-primary">EFDA Portal</span>
          <div className="ml-lg hidden items-center gap-lg lg:flex">
            {navLinks.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={link.onClick}
                className={`text-label-md font-semibold transition-colors ${
                  link.label === "Home"
                    ? "text-primary"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-sm md:gap-md">
          <Link
            href="/login"
            className="rounded-lg bg-primary px-md py-sm text-label-md font-semibold text-on-primary transition-opacity hover:opacity-90 md:px-lg"
          >
            Login
          </Link>
          <button
            type="button"
            className="p-sm lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <MaterialIcon name={mobileMenuOpen ? "close" : "menu"} className="text-primary" />
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="absolute left-0 right-0 top-16 border-b border-outline-variant bg-surface-container-lowest p-md shadow-lg lg:hidden">
            <div className="flex flex-col gap-sm">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => {
                    link.onClick();
                    setMobileMenuOpen(false);
                  }}
                  className="rounded-lg px-md py-sm text-left text-label-md text-on-surface-variant hover:bg-surface-container-low"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      <main>
        {/* Hero Section */}
        <section
          className="hero-clip relative flex min-h-[600px] items-center overflow-hidden pt-24 md:min-h-[850px] md:pt-16"
          style={{ background: "linear-gradient(135deg, #002045 0%, #1a365d 100%)" }}
        >
          <div className="absolute inset-0 z-0">
            <div
              className="absolute left-0 top-0 h-full w-full"
              style={{
                background:
                  "radial-gradient(circle at 10% 20%, rgba(26, 54, 93, 0.4) 0%, transparent 60%)",
              }}
            />
            <div className="absolute -right-20 top-0 h-full w-1/2 rotate-12 transform rounded-full bg-secondary opacity-5 blur-[120px]" />
          </div>

          <div className="container relative z-10 mx-auto px-lg md:px-xl">
            <div className="flex flex-col items-center gap-xl md:flex-row md:gap-2xl">
              <div className="w-full py-md text-left md:w-3/5 md:py-2xl">
                <div className="mb-lg inline-flex items-center gap-sm rounded-full border border-white/20 bg-white/10 px-md py-xs backdrop-blur-sm">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-secondary-fixed" />
                  <span className="text-label-sm uppercase tracking-widest text-primary-fixed">
                    Official Regulatory Portal
                  </span>
                </div>
                <h1 className="text-glow mb-lg text-headline-lg-mobile font-extrabold text-white md:text-[64px] md:leading-[1.1]">
                  Healthcare License <br className="hidden md:block" />
                  <span className="text-secondary-fixed">Management</span> System
                </h1>
                <p className="mb-xl max-w-2xl text-body-md leading-relaxed text-primary-fixed-dim opacity-90 md:text-body-lg">
                  Streamlining healthcare license approvals across Ethiopia with secure,
                  efficient, and transparent digital workflows. Built for professional
                  excellence and national health safety.
                </p>
                <div className="flex flex-col gap-md sm:flex-row sm:gap-lg">
                  <button
                    type="button"
                    onClick={() => scrollToId("status-check")}
                    className="flex w-full items-center justify-center gap-sm rounded-lg bg-secondary px-xl py-md text-label-md font-semibold text-white shadow-xl shadow-secondary/20 transition-all hover:scale-105 sm:w-auto"
                  >
                    Check Application Status
                    <MaterialIcon name="arrow_forward" />
                  </button>
                  <Link
                    href="/login"
                    className="w-full rounded-lg border-2 border-white/20 px-xl py-md text-center text-label-md font-semibold text-white backdrop-blur-sm transition-all hover:border-white hover:bg-white/10 sm:w-auto"
                  >
                    Officer Login
                  </Link>
                </div>
              </div>

              <div className="relative mb-2xl w-full md:mb-0 md:w-2/5">
                <div className="group relative z-10">
                  <div className="absolute -left-10 -top-10 hidden h-40 w-40 rounded-tl-3xl border-l-4 border-t-4 border-secondary/40 md:block" />
                  <div className="absolute -bottom-10 -right-10 hidden h-40 w-40 rounded-br-3xl border-b-4 border-r-4 border-primary-fixed-dim/30 md:block" />
                  <div className="image-clip relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
                    <Image
                      src={HERO_IMAGE}
                      alt="Ethiopian Healthcare Professionals"
                      width={600}
                      height={500}
                      className="h-[300px] w-full scale-95 object-cover transition-transform duration-700 ease-in-out group-hover:scale-110 md:h-[500px]"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Public Registry Status Check */}
        <section
          id="status-check"
          className="relative z-20 -mt-12 px-lg pb-xl md:-mt-16 md:px-xl md:pb-2xl"
        >
          <div className="container mx-auto max-w-4xl">
            <StatusCheckPanel />
          </div>
        </section>

        {/* Feature Bento Grid */}
        <section
          id="features"
          className="relative z-20 py-xl md:py-2xl"
          style={{ background: "linear-gradient(135deg, #f0f5ff 0%, #e2e8f0 100%)" }}
        >
          <div className="container mx-auto px-lg md:px-xl">
            <div className="mx-auto mb-xl max-w-2xl text-center">
              <span className="text-label-md uppercase tracking-widest text-secondary">
                Platform Features
              </span>
              <h2 className="mt-sm text-headline-lg-mobile font-bold text-primary md:text-headline-lg">
                Digital Transformation of Healthcare Compliance
              </h2>
              <p className="mt-md text-body-sm text-on-surface-variant md:text-body-md">
                A secure and automated ecosystem designed for the modern regulatory
                landscape.
              </p>
            </div>

            <div className="bento-grid">
              <div className="flex cursor-default flex-col justify-between rounded-xl border border-outline-variant bg-white p-lg shadow-sm transition-colors hover:border-secondary md:col-span-2">
                <div>
                  <div className="mb-lg flex h-12 w-12 items-center justify-center rounded-lg bg-surface-container">
                    <MaterialIcon name="digital_out_of_home" className="text-primary" />
                  </div>
                  <h3 className="text-headline-sm font-semibold text-primary">
                    Digital License Review
                  </h3>
                  <p className="mt-sm text-body-sm text-on-surface-variant md:text-body-md">
                    Comprehensive paperless workflows for initial applications, renewals,
                    and professional upgrades across all healthcare sectors.
                  </p>
                </div>
                <div className="mt-xl flex justify-end">
                  <MaterialIcon
                    name="clinical_notes"
                    className="text-outline opacity-20"
                    size={48}
                  />
                </div>
              </div>

              <div className="cursor-default rounded-xl border border-outline-variant bg-white p-lg shadow-sm transition-colors hover:border-secondary md:col-span-1">
                <div className="mb-lg flex h-12 w-12 items-center justify-center rounded-lg bg-secondary-fixed">
                  <MaterialIcon
                    name="speed"
                    className="text-on-secondary-fixed-variant"
                  />
                </div>
                <h3 className="text-headline-sm font-semibold text-primary">
                  Faster Approvals
                </h3>
                <p className="mt-sm text-body-sm text-on-surface-variant">
                  Automated validation reduces processing time by 60% compared to
                  traditional manual systems.
                </p>
              </div>

              <div className="cursor-default rounded-xl border border-outline-variant bg-white p-lg shadow-sm transition-colors hover:border-secondary md:col-span-1">
                <div className="mb-lg flex h-12 w-12 items-center justify-center rounded-lg bg-primary-container">
                  <MaterialIcon name="security" className="text-white" filled />
                </div>
                <h3 className="text-headline-sm font-semibold text-primary">Secure Vault</h3>
                <p className="mt-sm text-body-sm text-on-surface-variant">
                  Encrypted storage for sensitive medical credentials and institutional
                  documentation.
                </p>
              </div>

              <div className="cursor-default rounded-xl border border-outline-variant bg-white p-lg shadow-sm transition-colors hover:border-secondary md:col-span-1">
                <div className="mb-lg flex h-12 w-12 items-center justify-center rounded-lg bg-surface-variant">
                  <MaterialIcon name="analytics" className="text-primary" filled />
                </div>
                <h3 className="text-headline-sm font-semibold text-primary">
                  Responsible Audit
                </h3>
                <p className="mt-sm text-body-sm text-on-surface-variant">
                  Full transparency with end-to-end tracking of every application status.
                </p>
              </div>

              <div className="group relative flex cursor-default flex-col overflow-hidden rounded-xl border border-outline-variant bg-surface-container-low p-lg shadow-sm md:col-span-3 md:flex-row md:items-center md:gap-xl">
                <div className="z-10 mb-lg w-full md:mb-0 md:w-1/2">
                  <h3 className="text-headline-md font-semibold text-primary">
                    Nationwide Integration
                  </h3>
                  <p className="mt-sm text-body-sm text-on-surface-variant md:text-body-md">
                    Connecting regional health bureaus with the central Ministry of Health
                    database for unified regulatory oversight.
                  </p>
                  <ul className="mt-lg space-y-sm">
                    <li className="flex items-center gap-sm text-label-md text-on-surface">
                      <MaterialIcon name="check_circle" className="text-secondary" filled />
                      Inter-regional Mobility Support
                    </li>
                    <li className="flex items-center gap-sm text-label-md text-on-surface">
                      <MaterialIcon name="check_circle" className="text-secondary" filled />
                      Unified Compliance Standards
                    </li>
                  </ul>
                </div>
                <div className="relative h-48 w-full overflow-hidden rounded-lg opacity-60 transition-transform duration-1000 md:absolute md:right-0 md:top-0 md:h-full md:w-1/2 md:translate-x-10 md:rounded-none md:opacity-100 md:group-hover:translate-x-5">
                  <Image
                    src={MAP_IMAGE}
                    alt="Healthcare Coverage Map"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Authority Section */}
        <section className="border-y border-outline-variant bg-white py-xl md:py-2xl">
          <div className="container mx-auto flex flex-col items-center justify-between gap-xl px-lg md:flex-row md:px-xl">
            <div className="flex flex-col items-center gap-lg text-center sm:flex-row sm:text-left">
              <Image
                src={MOH_LOGO}
                alt="Ministry of Health Logo"
                width={80}
                height={80}
                className="h-16 w-16 object-contain md:h-20 md:w-20"
              />
              <div>
                <h4 className="text-headline-sm font-semibold uppercase text-primary">
                  Ministry of Health
                </h4>
                <p className="text-label-sm text-on-surface-variant md:text-label-md">
                  Federal Democratic Republic of Ethiopia
                </p>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-xl border-t border-outline-variant pt-xl md:border-l md:border-t-0 md:pl-xl md:pt-0">
              <div className="min-w-[80px] text-center">
                <p className="text-headline-md font-semibold text-secondary">100%</p>
                <p className="text-label-sm text-on-surface-variant">Secure Data</p>
              </div>
              <div className="min-w-[80px] text-center">
                <p className="text-headline-md font-semibold text-secondary">24/7</p>
                <p className="text-label-sm text-on-surface-variant">Portal Access</p>
              </div>
              <div className="min-w-[80px] text-center">
                <p className="text-headline-md font-semibold text-secondary">Verified</p>
                <p className="text-label-sm text-on-surface-variant">Accreditations</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-surface-container-high py-xl text-center md:py-2xl">
          <div className="container mx-auto px-lg md:px-xl">
            <h2 className="text-headline-lg-mobile font-bold text-primary md:text-headline-lg">
              Ready to Manage Your License?
            </h2>
            <p className="mx-auto mt-md max-w-2xl text-body-md text-on-surface-variant md:text-body-lg">
              Join thousands of healthcare professionals and institutions already utilizing
              the EFDA portal for their licensing needs.
            </p>
            <div className="mt-xl flex flex-col justify-center gap-md sm:flex-row">
              <Link
                href="/login"
                className="w-full rounded-lg bg-primary px-2xl py-md text-label-md font-semibold text-on-primary transition-colors hover:bg-primary-container sm:w-auto"
              >
                Portal Login
              </Link>
              <button
                type="button"
                onClick={() => scrollToId("status-check")}
                className="w-full rounded-lg border border-outline-variant bg-white px-2xl py-md text-label-md font-semibold text-primary transition-colors hover:bg-surface-container-lowest sm:w-auto"
              >
                Public Registry
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        id="footer"
        className="w-full border-t border-outline-variant bg-surface-container-lowest py-xl"
      >
        <div className="mx-auto max-w-container-max px-lg md:px-xl">
          <div className="mb-xl grid grid-cols-1 gap-xl sm:grid-cols-2 md:grid-cols-4">
            <div className="col-span-1 sm:col-span-2">
              <div className="mb-md flex items-center gap-sm">
                <span className="text-headline-sm font-bold text-primary">EFDA Portal</span>
              </div>
              <p className="max-w-md text-body-sm text-on-surface-variant">
                The official Ethiopian Food and Drug Authority (EFDA) regulatory portal
                for healthcare professional licensing and institutional accreditation.
                Committed to excellence in healthcare regulation.
              </p>
            </div>
            <div>
              <h5 className="mb-md text-label-md uppercase text-primary">Contact Support</h5>
              <ul className="space-y-sm text-body-sm text-on-surface-variant">
                <li className="flex items-center gap-xs">
                  <MaterialIcon name="mail" className="text-sm" />
                  support@moh.gov.et
                </li>
                <li className="flex items-center gap-xs">
                  <MaterialIcon name="call" className="text-sm" />
                  +251 11 551 7011
                </li>
                <li className="flex items-center gap-xs">
                  <MaterialIcon name="location_on" className="text-sm" />
                  Sudan St, Addis Ababa, Ethiopia
                </li>
              </ul>
            </div>
            <div>
              <h5 className="mb-md text-label-md uppercase text-primary">Quick Links</h5>
              <ul className="space-y-sm text-body-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToId("status-check")}
                    className="text-on-surface-variant transition-colors hover:text-primary"
                  >
                    Check Application Status
                  </button>
                </li>
                <li>
                  <Link
                    href="/login"
                    className="text-on-surface-variant transition-colors hover:text-primary"
                  >
                    Officer Login
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col items-center justify-between border-t border-outline-variant pt-lg text-center md:flex-row md:text-left">
            <p className="text-label-sm text-on-surface-variant">
              © {new Date().getFullYear()} Ministry of Health - Ethiopia. All Rights
              Reserved.
            </p>
            <div className="mt-md flex gap-lg md:mt-0">
              <span className="text-on-surface-variant">
                <MaterialIcon name="language" />
              </span>
              <span className="text-on-surface-variant">
                <MaterialIcon name="public" />
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
