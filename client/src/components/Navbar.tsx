import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: t("nav.home"), href: "/" },
    { name: t("nav.store"), href: "/store" },
    { name: t("nav.team"), href: "/team" },
    { name: t("nav.matches"), href: "/matches" },
    { name: t("nav.highlights"), href: "/highlights" },
    { name: t("contact.title"), href: "/contact" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-transparent",
        scrolled ? "bg-background/90 backdrop-blur-md border-primary/20 py-2" : "bg-transparent py-6"
      )}
    >
      <div className="container flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <div className="flex items-center gap-3 cursor-pointer group">
            <img 
              src="/images/logo.png" 
              alt="HRSHO CLAN" 
              className="h-12 w-auto transition-transform group-hover:scale-105" 
            />
            <div className="hidden md:flex flex-col">
              <span className="font-display font-bold text-2xl tracking-widest leading-none text-white group-hover:text-primary transition-colors">
                HRSHO
              </span>
              <span className="font-teko text-xl tracking-[0.2em] leading-none text-primary">
                CLAN
              </span>
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href}>
              <span
                className={cn(
                  "font-display font-bold text-sm tracking-widest cursor-pointer relative py-1 transition-colors hover:text-primary",
                  location === link.href ? "text-primary" : "text-muted-foreground"
                )}
              >
                {link.name}
                <span 
                  className={cn(
                    "absolute bottom-0 left-0 w-full h-[2px] bg-primary transform scale-x-0 transition-transform duration-300 origin-right",
                    location === link.href && "scale-x-100 origin-left"
                  )} 
                />
              </span>
            </Link>
          ))}
          
          <LanguageSwitcher />
          
          <a 
            href="https://discord.gg" 
            target="_blank" 
            rel="noreferrer"
            className="px-6 py-2 bg-primary text-black font-display font-bold text-sm tracking-wider clip-corner-br hover:bg-white transition-colors"
          >
            {t("nav.join")}
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[60px] bg-background/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center gap-8 md:hidden animate-in fade-in slide-in-from-top-5">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href}>
              <span
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "font-display font-bold text-2xl tracking-widest cursor-pointer hover:text-primary",
                  location === link.href ? "text-primary" : "text-white"
                )}
              >
                {link.name}
              </span>
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
