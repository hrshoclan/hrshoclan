import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Twitter, Twitch, MessageCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "wouter";

export default function Team() {
  const { t } = useLanguage();
  const players = [
    { 
      id: 1, 
      nickname: "NEXUS", 
      role: t("role.igl"), 
      name: "Alexei Volkov", 
      country: "RU", 
      image: "/images/player-placeholder.jpg",
      social: {
        twitter: "https://twitter.com",
        twitch: "https://twitch.tv",
        discord: "https://discord.gg"
      }
    },
    { 
      id: 2, 
      nickname: "PHANTOM", 
      role: t("role.awper"), 
      name: "Dmitry Sokolov", 
      country: "RU", 
      image: "/images/player-placeholder.jpg",
      social: {
        twitter: "https://twitter.com",
        twitch: "https://twitch.tv",
        discord: "https://discord.gg"
      }
    },
    { 
      id: 3, 
      nickname: "STRIKER", 
      role: t("role.entry"), 
      name: "Ivan Petrov", 
      country: "RU", 
      image: "/images/player-placeholder.jpg",
      social: {
        twitter: "https://twitter.com",
        twitch: "https://twitch.tv",
        discord: "https://discord.gg"
      }
    },
    { 
      id: 4, 
      nickname: "GHOST", 
      role: t("role.lurker"), 
      name: "Sergey Ivanov", 
      country: "RU", 
      image: "/images/player-placeholder.jpg",
      social: {
        twitter: "https://twitter.com",
        twitch: "https://twitch.tv",
        discord: "https://discord.gg"
      }
    },
    { 
      id: 5, 
      nickname: "TITAN", 
      role: t("role.support"), 
      name: "Maxim Popov", 
      country: "RU", 
      image: "/images/player-placeholder.jpg",
      social: {
        twitter: "https://twitter.com",
        twitch: "https://twitch.tv",
        discord: "https://discord.gg"
      }
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <div className="pt-32 pb-12 container">
        {/* Team Banner */}
        <div className="mb-16 rounded-lg overflow-hidden border border-white/10 clip-corner-both">
          <img 
            src="/images/team-banner.png" 
            alt="HRSHO CLAN Team" 
            className="w-full h-auto object-cover"
          />
        </div>

        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-8xl font-display font-bold text-white mb-4">
            {t("team.title")} <span className="text-primary">{t("team.title_accent")}</span>
          </h1>
          <p className="text-xl text-muted-foreground font-mono max-w-2xl mx-auto">
            {t("team.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {players.map((player) => (
            <div key={player.id} onClick={() => window.location.href = `/player/${player.nickname.toLowerCase()}`} className="group relative bg-card border border-white/5 hover:border-primary transition-all duration-300 clip-corner-tl overflow-hidden block cursor-pointer">
              <div className="aspect-[3/4] relative">
                <img 
                  src={player.image} 
                  alt={player.nickname} 
                  className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                
                <div className="absolute bottom-0 left-0 w-full p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 bg-primary text-black text-xs font-bold font-mono">{player.country}</span>
                    <span className="text-primary font-mono text-xs tracking-widest">{player.role}</span>
                  </div>
                  <h2 className="text-5xl font-display font-bold text-white italic mb-1">{player.nickname}</h2>
                  <p className="text-muted-foreground font-mono text-sm">{player.name}</p>
                </div>
              </div>
              
              {/* Social Links Overlay */}
              <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-10 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                <SocialButton icon={<Twitter size={16} />} href={player.social.twitter} title="Twitter" />
                <SocialButton icon={<Twitch size={16} />} href={player.social.twitch} title="Twitch" />
                <SocialButton icon={<MessageCircle size={16} />} href={player.social.discord} title="Discord" />
              </div>
            </div>
          ))}
          
          {/* Coach Card */}
          <div className="group relative bg-card border border-white/5 hover:border-primary transition-all duration-300 clip-corner-tl overflow-hidden flex flex-col justify-center items-center p-8 text-center">
            <div className="w-32 h-32 rounded-full bg-white/5 mb-6 flex items-center justify-center border border-white/10">
              <span className="font-display font-bold text-4xl text-white/20">COACH</span>
            </div>
            <h2 className="text-4xl font-display font-bold text-white italic mb-1">STRATOS</h2>
            <p className="text-primary font-mono text-xs tracking-widest mb-4">{t("team.coach")}</p>
            <p className="text-muted-foreground text-sm">{t("team.coach_desc")}</p>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}

function SocialButton({ icon, href, title }: { icon: React.ReactNode; href: string; title: string }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noreferrer"
      title={title}
      onClick={(e) => e.stopPropagation()}
      className="w-8 h-8 bg-black/50 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center hover:bg-primary hover:text-black hover:border-primary transition-colors duration-200"
    >
      {icon}
    </a>
  );
}
