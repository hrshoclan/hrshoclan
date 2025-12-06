import { Link } from "wouter";
import { Youtube, Twitch, Instagram, Send, MessageCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-card border-t border-primary/20 pt-16 pb-8 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
      <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img src="/images/logo.png" alt="HRSHO CLAN" className="h-10 w-auto" />
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl tracking-widest leading-none text-white">
                  HRSHO
                </span>
                <span className="font-teko text-lg tracking-[0.2em] leading-none text-primary">
                  CLAN
                </span>
              </div>
            </div>
            <p className="text-muted-foreground font-body max-w-md mb-6">
              {t("footer.brand_desc")}
            </p>
            <div className="flex gap-4">
              <SocialIcon icon={<Youtube size={20} />} href="#" />
              <SocialIcon icon={<Twitch size={20} />} href="#" />
              <SocialIcon icon={<Instagram size={20} />} href="#" />
              <SocialIcon icon={<Send size={20} />} href="#" /> {/* Telegram */}
              <SocialIcon icon={<MessageCircle size={20} />} href="#" /> {/* VK */}
            </div>
          </div>

          {/* Links Column */}
          <div>
            <h3 className="text-white font-display font-bold text-lg mb-6 border-l-2 border-primary pl-3">
              {t("footer.nav")}
            </h3>
            <ul className="space-y-3 font-body text-muted-foreground">
              <li><Link href="/"><span className="hover:text-primary cursor-pointer transition-colors">Home</span></Link></li>
              <li><Link href="/store"><span className="hover:text-primary cursor-pointer transition-colors">Store</span></Link></li>
              <li><Link href="/team"><span className="hover:text-primary cursor-pointer transition-colors">Team</span></Link></li>
              <li><Link href="/matches"><span className="hover:text-primary cursor-pointer transition-colors">Matches</span></Link></li>
              <li><Link href="/highlights"><span className="hover:text-primary cursor-pointer transition-colors">Highlights</span></Link></li>
            </ul>
          </div>

          {/* Newsletter/Contact */}
          <div>
            <h3 className="text-white font-display font-bold text-lg mb-6 border-l-2 border-primary pl-3">
              {t("footer.contact")}
            </h3>
            <p className="text-muted-foreground font-body text-sm mb-4">
              {t("footer.contact_text")}
            </p>
            <a href="mailto:contact@hrshoclan.com" className="text-primary font-mono hover:underline">
              contact@hrshoclan.com
            </a>
            
            <div className="mt-6 p-4 border border-white/10 bg-black/20 clip-corner-br">
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">{t("footer.system_status")}</p>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-green-500 font-mono text-xs">{t("footer.online")}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-xs font-mono">
            {t("footer.copyright")}
          </p>
          <p className="text-muted-foreground text-xs font-mono">
            {t("footer.designed")}
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ icon, href }: { icon: React.ReactNode, href: string }) {
  return (
    <a 
      href={href} 
      className="w-10 h-10 flex items-center justify-center border border-white/10 bg-white/5 hover:bg-primary hover:text-black hover:border-primary transition-all duration-300 clip-corner-tl"
    >
      {icon}
    </a>
  );
}
