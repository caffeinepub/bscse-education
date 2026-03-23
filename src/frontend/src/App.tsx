import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  Briefcase,
  Facebook,
  Globe,
  GraduationCap,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  Twitter,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-3 flex-shrink-0">
            <img
              src="/assets/generated/bscse-logo-transparent.dim_300x80.png"
              alt="BSCSE Education Logo"
              className="h-12 w-auto object-contain"
            />
          </div>

          <nav className="hidden lg:flex items-center gap-8">
            {["Home", "About Us", "Services", "Global Reach", "Contact"].map(
              (item) => (
                <button
                  type="button"
                  key={item}
                  data-ocid={`nav.${item.toLowerCase().replace(/ /g, "_")}.link`}
                  onClick={() =>
                    scrollTo(item.toLowerCase().replace(/ /g, "-"))
                  }
                  className="text-sm font-semibold text-[oklch(var(--navy))] hover:text-[oklch(var(--gold))] transition-colors tracking-wide uppercase"
                >
                  {item}
                </button>
              ),
            )}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+31651860670"
              className="flex items-center gap-2 text-sm font-semibold text-[oklch(var(--navy))] hover:text-[oklch(var(--gold))] transition-colors"
            >
              <Phone className="h-4 w-4" />
              +31651860670
            </a>
            <Button
              data-ocid="nav.consultation.button"
              onClick={() => scrollTo("contact")}
              className="bg-[oklch(var(--gold))] hover:bg-[oklch(0.62_0.12_70)] text-white font-semibold px-5"
            >
              Request Consultation
            </Button>
          </div>

          <button
            type="button"
            className="lg:hidden text-[oklch(var(--navy))]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-4 pb-4">
          <nav className="flex flex-col gap-3 pt-3">
            {["Home", "About Us", "Services", "Global Reach", "Contact"].map(
              (item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() =>
                    scrollTo(item.toLowerCase().replace(/ /g, "-"))
                  }
                  className="text-sm font-semibold text-left text-[oklch(var(--navy))] hover:text-[oklch(var(--gold))] py-2 tracking-wide uppercase"
                >
                  {item}
                </button>
              ),
            )}
            <a
              href="tel:+31651860670"
              className="flex items-center gap-2 text-sm font-semibold text-[oklch(var(--navy))] py-2"
            >
              <Phone className="h-4 w-4" />
              +31651860670
            </a>
            <Button
              onClick={() => scrollTo("contact")}
              className="bg-[oklch(var(--gold))] text-white font-semibold w-full"
            >
              Request Consultation
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}

function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-[85vh] flex items-center justify-center text-white overflow-hidden"
      style={{
        backgroundImage:
          "url('/assets/generated/hero-education-campus.dim_1600x700.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[oklch(0.15_0.062_230/0.90)] to-[oklch(0.22_0.05_215/0.85)]" />
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-[oklch(var(--gold))] text-sm font-bold uppercase tracking-[0.3em] mb-4"
        >
          Welcome to BSCSE Education
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-tight mb-6"
        >
          Your Trusted Partner in{" "}
          <span className="text-[oklch(var(--gold))]">Global Education</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-white/80 mb-10 max-w-2xl mx-auto"
        >
          Connecting students worldwide with premier educational opportunities
          and guiding them toward world-class academic institutions.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button
            data-ocid="hero.services.button"
            onClick={() => scrollTo("services")}
            className="bg-[oklch(var(--gold))] hover:bg-[oklch(0.62_0.12_70)] text-white font-bold px-8 py-6 text-base uppercase tracking-wider"
          >
            Our Services
          </Button>
          <Button
            data-ocid="hero.about.button"
            onClick={() => scrollTo("about-us")}
            variant="outline"
            className="border-2 border-white text-white bg-transparent hover:bg-white hover:text-[oklch(var(--navy))] font-bold px-8 py-6 text-base uppercase tracking-wider"
          >
            About BSCSE
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about-us" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-card">
              <div
                className="h-80 w-full"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.27 0.062 230) 0%, oklch(0.35 0.07 215) 50%, oklch(0.22 0.05 230) 100%)",
                }}
              >
                <div className="flex items-center justify-center h-full">
                  <div className="text-center text-white p-8">
                    <GraduationCap
                      className="h-20 w-20 mx-auto mb-4 opacity-80"
                      style={{ color: "oklch(var(--gold))" }}
                    />
                    <p
                      className="text-3xl font-bold"
                      style={{ color: "oklch(var(--gold))" }}
                    >
                      15+
                    </p>
                    <p className="text-lg font-semibold mt-1">
                      Years of Excellence
                    </p>
                    <p className="text-white/70 mt-2 text-sm">
                      Guiding students to top universities worldwide
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-4 bg-white rounded-xl shadow-card p-4 flex items-center gap-3">
              <div
                className="h-12 w-12 rounded-full flex items-center justify-center"
                style={{ background: "oklch(var(--gold))" }}
              >
                <Globe className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-[oklch(var(--navy))] text-sm">
                  Global Presence
                </p>
                <p className="text-xs text-[oklch(var(--muted-text))]">
                  Paris &amp; New York
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[oklch(var(--gold))] text-xs font-bold uppercase tracking-[0.3em] mb-3">
              Who We Are
            </p>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-[oklch(var(--navy))] mb-6 leading-tight">
              About BSCSE Education
            </h2>
            <p className="text-[oklch(var(--muted-text))] text-base leading-relaxed mb-8">
              BSCSE Education is a premier global education consultancy
              headquartered in Paris, France. We specialize in guiding students
              towards world-class academic institutions and providing
              comprehensive educational consulting services. Our team of
              experienced consultants brings deep expertise in international
              admissions, visa procedures, and career planning.
            </p>
            <div className="border-t border-gray-100 pt-8">
              <p className="text-[oklch(var(--navy))] font-bold text-sm uppercase tracking-widest mb-6">
                Our Global Footprint
              </p>
              <svg
                viewBox="0 0 800 400"
                className="w-full max-w-md opacity-70"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-labelledby="world-map-title"
                role="img"
              >
                <title id="world-map-title">
                  Global footprint map showing Paris and New York offices
                </title>
                <path
                  d="M80 80 L160 70 L180 90 L190 130 L170 160 L140 170 L110 180 L90 160 L70 140 L60 110 Z"
                  fill="oklch(0.27 0.062 230)"
                  opacity="0.7"
                />
                <path
                  d="M140 200 L180 190 L200 220 L195 270 L175 300 L150 310 L130 280 L125 240 Z"
                  fill="oklch(0.27 0.062 230)"
                  opacity="0.7"
                />
                <path
                  d="M350 60 L400 55 L420 75 L410 100 L390 110 L360 105 L340 85 Z"
                  fill="oklch(0.27 0.062 230)"
                  opacity="0.9"
                />
                <path
                  d="M360 130 L400 120 L430 145 L435 200 L420 240 L390 260 L360 250 L340 210 L335 165 Z"
                  fill="oklch(0.27 0.062 230)"
                  opacity="0.7"
                />
                <path
                  d="M430 50 L560 40 L600 70 L610 110 L580 130 L540 140 L480 130 L440 110 L420 80 Z"
                  fill="oklch(0.27 0.062 230)"
                  opacity="0.7"
                />
                <path
                  d="M560 220 L620 210 L640 240 L630 270 L590 280 L560 265 L545 240 Z"
                  fill="oklch(0.27 0.062 230)"
                  opacity="0.7"
                />
                <circle cx="378" cy="75" r="8" fill="oklch(var(--gold))" />
                <circle
                  cx="378"
                  cy="75"
                  r="14"
                  fill="oklch(var(--gold))"
                  opacity="0.3"
                />
                <text
                  x="390"
                  y="72"
                  fontSize="12"
                  fill="oklch(0.27 0.062 230)"
                  fontWeight="bold"
                >
                  Paris HQ
                </text>
                <circle cx="130" cy="125" r="8" fill="oklch(var(--gold))" />
                <circle
                  cx="130"
                  cy="125"
                  r="14"
                  fill="oklch(var(--gold))"
                  opacity="0.3"
                />
                <text
                  x="142"
                  y="122"
                  fontSize="12"
                  fill="oklch(0.27 0.062 230)"
                  fontWeight="bold"
                >
                  New York
                </text>
                <line
                  x1="130"
                  y1="125"
                  x2="378"
                  y2="75"
                  stroke="oklch(var(--gold))"
                  strokeWidth="1.5"
                  strokeDasharray="6 4"
                  opacity="0.6"
                />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const services = [
    {
      icon: GraduationCap,
      title: "University Admissions",
      description:
        "Expert guidance through the entire admissions process for top universities worldwide. We help you choose the right institution and craft compelling applications.",
    },
    {
      icon: Globe,
      title: "Visa & Immigration",
      description:
        "Expert support for student visa applications and immigration procedures. We ensure a smooth transition for international students navigating complex visa requirements.",
    },
    {
      icon: Briefcase,
      title: "Career Counseling",
      description:
        "Professional career guidance and academic pathway planning tailored to your goals. Our consultants help you chart a successful future from day one.",
    },
  ];

  return (
    <section
      id="services"
      className="py-24"
      style={{ background: "oklch(0.22 0.055 230)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[oklch(var(--gold))] text-xs font-bold uppercase tracking-[0.3em] mb-3"
          >
            Our Services
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl lg:text-4xl font-extrabold text-white"
          >
            Comprehensive Education Solutions
          </motion.h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              data-ocid={`services.item.${i + 1}`}
              className="bg-white rounded-2xl p-8 shadow-card flex flex-col gap-4"
            >
              <div
                className="h-14 w-14 rounded-xl flex items-center justify-center"
                style={{ background: "oklch(0.96 0.01 230)" }}
              >
                <service.icon
                  className="h-7 w-7"
                  style={{ color: "oklch(0.27 0.062 230)" }}
                />
              </div>
              <h3 className="text-xl font-bold text-[oklch(var(--navy))]">
                {service.title}
              </h3>
              <p className="text-[oklch(var(--muted-text))] text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LocationsSection() {
  return (
    <section
      id="global-reach"
      className="py-24"
      style={{ background: "oklch(0.96 0.004 220)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-[oklch(var(--gold))] text-xs font-bold uppercase tracking-[0.3em] mb-3">
            Global Reach &amp; Locations
          </p>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-[oklch(var(--navy))]">
            Our International Offices
          </h2>
        </div>
        <div className="bg-gray-100 rounded-3xl p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              data-ocid="locations.item.1"
              className="bg-white rounded-2xl p-8 shadow-card"
            >
              <div className="flex items-start gap-4 mb-6">
                <div
                  className="h-12 w-12 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: "oklch(0.27 0.062 230)" }}
                >
                  <MapPin className="h-6 w-6 text-white" />
                </div>
                <div>
                  <span
                    className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-2 text-white"
                    style={{ background: "oklch(var(--gold))" }}
                  >
                    Main Headquarters
                  </span>
                  <h3 className="text-xl font-bold text-[oklch(var(--navy))]">
                    🇫🇷 France Office
                  </h3>
                </div>
              </div>
              <div className="space-y-3 text-sm">
                <p className="font-bold text-[oklch(var(--navy))]">
                  BSCSE Education
                </p>
                <p className="text-[oklch(var(--muted-text))]">
                  8 rue Nationale
                </p>
                <p className="text-[oklch(var(--muted-text))]">
                  Paris, Île-de-France
                </p>
                <p className="text-[oklch(var(--muted-text))]">75006, France</p>
                <div className="border-t border-gray-100 pt-3 space-y-2">
                  <p className="flex items-center gap-2 text-[oklch(var(--navy))] font-medium">
                    <Phone className="h-4 w-4 text-[oklch(var(--gold))] flex-shrink-0" />
                    <a href="tel:+31651860670" className="hover:underline">
                      +31651860670
                    </a>
                  </p>
                  <p className="flex items-center gap-2 text-[oklch(var(--navy))] font-medium break-all">
                    <Mail className="h-4 w-4 text-[oklch(var(--gold))] flex-shrink-0" />
                    <a
                      href="mailto:NishantSanghvi@bscse.okcx.edu.rs"
                      className="hover:underline text-xs"
                    >
                      NishantSanghvi@bscse.okcx.edu.rs
                    </a>
                  </p>
                  <p className="flex items-center gap-2 text-[oklch(var(--muted-text))] text-xs">
                    <span className="font-semibold text-[oklch(var(--navy))]">
                      Education Consultant:
                    </span>{" "}
                    Nishant Sanghvi
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              data-ocid="locations.item.2"
              className="bg-white rounded-2xl p-8 shadow-card"
            >
              <div className="flex items-start gap-4 mb-6">
                <div
                  className="h-12 w-12 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: "oklch(0.27 0.062 230)" }}
                >
                  <MapPin className="h-6 w-6 text-white" />
                </div>
                <div>
                  <span
                    className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-2 text-white"
                    style={{ background: "oklch(0.48 0.02 220)" }}
                  >
                    USA Office
                  </span>
                  <h3 className="text-xl font-bold text-[oklch(var(--navy))]">
                    🇺🇸 United States Office
                  </h3>
                </div>
              </div>
              <div className="space-y-3 text-sm">
                <p className="font-bold text-[oklch(var(--navy))]">
                  BSCSE Education
                </p>
                <p className="text-[oklch(var(--muted-text))]">
                  1348 Junkins Avenue
                </p>
                <p className="text-[oklch(var(--muted-text))]">
                  Albany, Georgia, 31701
                </p>
                <p className="text-[oklch(var(--muted-text))]">United States</p>
                <div className="border-t border-gray-100 pt-3">
                  <p className="text-[oklch(var(--muted-text))] text-xs italic">
                    For inquiries, please contact our France headquarters.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    toast.success("Message sent! We'll get back to you soon.");
    setForm({ name: "", email: "", message: "" });
    setLoading(false);
  };

  return (
    <section
      id="contact"
      className="py-24"
      style={{ background: "oklch(0.22 0.055 230)" }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-[oklch(var(--gold))] text-xs font-bold uppercase tracking-[0.3em] mb-3">
            Reach Out
          </p>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-white mb-4">
            Get in Touch
          </h2>
          <p className="text-white/70">
            Our Education Consultant is ready to help you start your journey.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          <div className="bg-white/10 rounded-xl p-5 text-center">
            <p className="text-[oklch(var(--gold))] text-xs font-bold uppercase tracking-widest mb-2">
              Consultant
            </p>
            <p className="text-white font-semibold">Nishant Sanghvi</p>
            <p className="text-white/60 text-xs mt-1">Education Consultant</p>
          </div>
          <div className="bg-white/10 rounded-xl p-5 text-center">
            <p className="text-[oklch(var(--gold))] text-xs font-bold uppercase tracking-widest mb-2">
              Email
            </p>
            <a
              href="mailto:NishantSanghvi@bscse.okcx.edu.rs"
              className="text-white font-semibold hover:text-[oklch(var(--gold))] transition-colors text-xs break-all"
            >
              NishantSanghvi@bscse.okcx.edu.rs
            </a>
          </div>
          <div className="bg-white/10 rounded-xl p-5 text-center">
            <p className="text-[oklch(var(--gold))] text-xs font-bold uppercase tracking-widest mb-2">
              Phone
            </p>
            <a
              href="tel:+31651860670"
              className="text-white font-semibold hover:text-[oklch(var(--gold))] transition-colors"
            >
              +31651860670
            </a>
            <p className="text-white/60 text-xs mt-1">France</p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white/5 rounded-2xl p-8 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contact-name"
                className="text-white/80 text-sm font-medium mb-2 block"
              >
                Full Name
              </label>
              <Input
                id="contact-name"
                data-ocid="contact.input"
                placeholder="Your full name"
                value={form.name}
                onChange={(e) =>
                  setForm((p) => ({ ...p, name: e.target.value }))
                }
                required
                className="bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-[oklch(var(--gold))]"
              />
            </div>
            <div>
              <label
                htmlFor="contact-email"
                className="text-white/80 text-sm font-medium mb-2 block"
              >
                Email Address
              </label>
              <Input
                id="contact-email"
                data-ocid="contact.email.input"
                type="email"
                placeholder="Your email address"
                value={form.email}
                onChange={(e) =>
                  setForm((p) => ({ ...p, email: e.target.value }))
                }
                required
                className="bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-[oklch(var(--gold))]"
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="contact-message"
              className="text-white/80 text-sm font-medium mb-2 block"
            >
              Message
            </label>
            <Textarea
              id="contact-message"
              data-ocid="contact.textarea"
              placeholder="Tell us about your educational goals..."
              value={form.message}
              onChange={(e) =>
                setForm((p) => ({ ...p, message: e.target.value }))
              }
              required
              rows={4}
              className="bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-[oklch(var(--gold))]"
            />
          </div>
          <div className="pt-2">
            <Button
              data-ocid="contact.submit_button"
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto bg-[oklch(var(--gold))] hover:bg-[oklch(0.62_0.12_70)] text-white font-bold px-10 py-3 text-base"
            >
              {loading ? "Sending..." : "Send Message"}
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}

const SOCIAL_LINKS = [
  { name: "facebook", Icon: Facebook, href: "#" },
  { name: "twitter", Icon: Twitter, href: "#" },
  { name: "linkedin", Icon: Linkedin, href: "#" },
  { name: "instagram", Icon: Instagram, href: "#" },
];

function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(window.location.hostname);

  return (
    <footer
      style={{ background: "oklch(0.18 0.05 230)" }}
      className="text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <img
              src="/assets/generated/bscse-logo-transparent.dim_300x80.png"
              alt="BSCSE Education"
              className="h-10 w-auto object-contain mb-4 brightness-200"
            />
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Premier global education consultancy headquartered in Paris,
              France.
            </p>
            <p className="text-white/50 text-xs">
              8 rue Nationale,
              <br />
              Paris, France
            </p>
          </div>

          <div>
            <h4 className="text-[oklch(var(--gold))] text-xs font-bold uppercase tracking-widest mb-5">
              Company
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Home", id: "home" },
                { label: "About Us", id: "about-us" },
                { label: "Services", id: "services" },
              ].map(({ label, id }) => (
                <li key={id}>
                  <button
                    type="button"
                    data-ocid={`footer.${id}.link`}
                    onClick={() => scrollTo(id)}
                    className="text-white/60 hover:text-white text-sm transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[oklch(var(--gold))] text-xs font-bold uppercase tracking-widest mb-5">
              Locations
            </h4>
            <ul className="space-y-3">
              <li>
                <button
                  type="button"
                  data-ocid="footer.paris.link"
                  onClick={() => scrollTo("global-reach")}
                  className="text-white/60 hover:text-white text-sm transition-colors"
                >
                  Paris HQ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  data-ocid="footer.usa.link"
                  onClick={() => scrollTo("global-reach")}
                  className="text-white/60 hover:text-white text-sm transition-colors"
                >
                  USA Office
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[oklch(var(--gold))] text-xs font-bold uppercase tracking-widest mb-5">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:NishantSanghvi@bscse.okcx.edu.rs"
                  className="text-white/60 hover:text-white text-sm transition-colors break-all"
                >
                  NishantSanghvi@bscse.okcx.edu.rs
                </a>
              </li>
              <li>
                <a
                  href="tel:+31651860670"
                  className="text-white/60 hover:text-white text-sm transition-colors"
                >
                  +31651860670
                </a>
              </li>
            </ul>
            <div className="flex gap-3 mt-6">
              {SOCIAL_LINKS.map(({ name, Icon, href }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={name}
                  className="h-9 w-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[oklch(var(--gold))] transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-white/40 text-xs">
          <p>© {year} BSCSE Education. All rights reserved.</p>
          <p>
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              className="hover:text-white/70 underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Toaster />
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <LocationsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
