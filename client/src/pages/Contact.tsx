import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { useLanguage } from "@/contexts/LanguageContext";
import { Mail, MapPin, MessageCircle } from "lucide-react";

export default function Contact() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <div className="pt-32 pb-24 container">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-4">
            {t("contact.title")}
          </h1>
          <p className="text-xl text-muted-foreground font-body max-w-2xl mx-auto">
            {t("contact.subtitle")}
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8">
            {/* Email */}
            <div className="bg-card border border-white/5 p-6 clip-corner-br hover:border-primary/50 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display font-bold text-white">Email</h3>
              </div>
              <p className="text-muted-foreground font-body text-sm mb-2">
                Business inquiries & partnerships:
              </p>
              <a
                href="mailto:business@hrshoclan.com"
                className="text-primary font-mono hover:underline break-all"
              >
                business@hrshoclan.com
              </a>
            </div>

            {/* Discord */}
            <div className="bg-card border border-white/5 p-6 clip-corner-br hover:border-primary/50 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display font-bold text-white">Discord</h3>
              </div>
              <p className="text-muted-foreground font-body text-sm mb-2">
                Join our community:
              </p>
              <a
                href="https://discord.gg/hrshoclan"
                target="_blank"
                rel="noreferrer"
                className="text-primary font-mono hover:underline"
              >
                discord.gg/hrshoclan
              </a>
            </div>

            {/* Location */}
            <div className="bg-card border border-white/5 p-6 clip-corner-br hover:border-primary/50 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display font-bold text-white">Location</h3>
              </div>
              <p className="text-muted-foreground font-body text-sm">
                Eastern Europe<br />
                Global Operations
              </p>
            </div>

            {/* Response Time */}
            <div className="bg-primary/5 border border-primary/20 p-6 clip-corner-br">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <p className="font-mono text-xs text-primary uppercase tracking-widest">
                  Response Time
                </p>
              </div>
              <p className="text-white font-display font-bold">24-48 hours</p>
              <p className="text-muted-foreground text-xs font-body mt-1">
                We typically respond within one business day
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-white/5 p-8 clip-corner-tl">
              <ContactForm />
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="border-t border-white/5 pt-20">
          <h2 className="text-3xl font-display font-bold text-white mb-12 text-center">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* FAQ Item 1 */}
            <div className="bg-card border border-white/5 p-6 clip-corner-br hover:border-primary/50 transition-colors group">
              <h3 className="font-display font-bold text-white mb-3 group-hover:text-primary transition-colors">
                How can I join HRSHO CLAN?
              </h3>
              <p className="text-muted-foreground font-body text-sm">
                We recruit through tryouts and open applications. Contact us via Discord or email
                with your credentials and demo links.
              </p>
            </div>

            {/* FAQ Item 2 */}
            <div className="bg-card border border-white/5 p-6 clip-corner-br hover:border-primary/50 transition-colors group">
              <h3 className="font-display font-bold text-white mb-3 group-hover:text-primary transition-colors">
                Do you accept sponsorship inquiries?
              </h3>
              <p className="text-muted-foreground font-body text-sm">
                Yes! We're open to partnerships with gaming brands, peripherals, and esports
                organizations. Email us for details.
              </p>
            </div>

            {/* FAQ Item 3 */}
            <div className="bg-card border border-white/5 p-6 clip-corner-br hover:border-primary/50 transition-colors group">
              <h3 className="font-display font-bold text-white mb-3 group-hover:text-primary transition-colors">
                Can we scrim against your team?
              </h3>
              <p className="text-muted-foreground font-body text-sm">
                Absolutely! We're always looking for competitive scrims. Reach out via Discord with
                your team details and preferred times.
              </p>
            </div>

            {/* FAQ Item 4 */}
            <div className="bg-card border border-white/5 p-6 clip-corner-br hover:border-primary/50 transition-colors group">
              <h3 className="font-display font-bold text-white mb-3 group-hover:text-primary transition-colors">
                Where do you stream?
              </h3>
              <p className="text-muted-foreground font-body text-sm">
                Follow us on Twitch for live matches, scrims, and content. Links are available in
                the footer of this website.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
