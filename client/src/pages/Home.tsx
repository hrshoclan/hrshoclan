import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, Crosshair, ShoppingBag, Users, Play } from "lucide-react";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Home() {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      
      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-bg.jpg" 
            alt="Tactical Background" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
          
          {/* Grid Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px]" />
        </div>

        {/* Content */}
        <div className="container relative z-10 flex flex-col items-center text-center mt-16">
          <div className="mb-4 flex items-center gap-2 text-primary font-mono text-sm tracking-[0.3em] animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="w-2 h-2 bg-primary inline-block" />
            {t("hero.welcome")}
            <span className="w-2 h-2 bg-primary inline-block" />
          </div>
          
          <h1 className="font-display font-bold text-6xl md:text-8xl lg:text-9xl tracking-tighter text-white mb-6 animate-in fade-in zoom-in-95 duration-1000 delay-100 drop-shadow-[0_0_15px_rgba(255,122,0,0.3)]">
            HRSHO <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-600">CLAN</span>
          </h1>
          
          <p className="font-body text-xl md:text-2xl text-muted-foreground max-w-2xl mb-10 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            {t("hero.tagline")}
          </p>
          
          <div className="flex flex-col md:flex-row gap-6 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-300">
            <Button 
              size="lg" 
              className="bg-primary text-black hover:bg-white hover:text-black font-display font-bold text-lg px-8 py-6 clip-corner-both tracking-wider transition-all duration-300 group"
            >
              {t("hero.join_btn")}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button 
              variant="outline" 
              size="lg" 
              className="border-white/20 text-white hover:bg-white/10 hover:border-primary font-display font-bold text-lg px-8 py-6 clip-corner-both tracking-wider backdrop-blur-sm"
            >
              {t("hero.roster_btn")}
            </Button>
          </div>
        </div>

        {/* Decorative HUD Elements */}
        <div className="absolute bottom-10 left-10 hidden md:block font-mono text-xs text-muted-foreground/50">
          {t("hero.coord")}<br/>
          {t("hero.sec")}
        </div>
        <div className="absolute bottom-10 right-10 hidden md:block font-mono text-xs text-primary/50 text-right">
          {t("hero.status")}<br/>
          {t("hero.ping")}
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-50">
          <span className="text-[10px] font-mono tracking-widest text-primary">{t("hero.scroll")}</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
        </div>
      </section>

      {/* LATEST MATCHES SECTION */}
      <section className="py-24 bg-background relative border-t border-white/5">
        <div className="container">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">
                <span className="text-primary">///</span> {t("matches.title")}
              </h2>
              <p className="text-muted-foreground font-mono">{t("matches.subtitle")}</p>
            </div>
            <Link href="/matches">
              <span className="hidden md:flex items-center gap-2 text-primary font-display font-bold hover:text-white transition-colors cursor-pointer">
                {t("matches.view_all")} <ArrowRight size={16} />
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Match Card 1 (Result) */}
            <MatchCard 
              status={t("matches.result")} 
              team1="HRSHO" 
              team2="NAVI" 
              score="13 : 11" 
              map="Mirage" 
              date="24 OCT" 
              win={true}
              t={t}
            />
            {/* Match Card 2 (Result) */}
            <MatchCard 
              status={t("matches.result")} 
              team1="HRSHO" 
              team2="FAZE" 
              score="09 : 13" 
              map="Nuke" 
              date="22 OCT" 
              win={false}
              t={t}
            />
            {/* Match Card 3 (Upcoming) */}
            <MatchCard 
              status={t("matches.upcoming")} 
              team1="HRSHO" 
              team2="G2" 
              score={t("matches.vs")} 
              map="Inferno" 
              date="TODAY 20:00" 
              isUpcoming={true}
              t={t}
            />
          </div>
        </div>
      </section>

      {/* TEAM ROSTER SECTION */}
      <section className="py-24 bg-card relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 skew-x-12 transform origin-top-right" />
        
        <div className="container relative z-10">
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {t("roster.title")} <span className="text-primary">{t("roster.title_accent")}</span>
            </h2>
            <div className="w-24 h-1 bg-primary clip-corner-br" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {['SNIPER', 'RIFLER', 'IGL', 'SUPPORT', 'ENTRY'].map((role, i) => (
              <div key={i} className="group relative h-[400px] bg-black/40 border border-white/5 hover:border-primary/50 transition-all duration-300 overflow-hidden clip-corner-tl">
                <img 
                  src="/images/player-placeholder.jpg" 
                  alt="Player" 
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                
                <div className="absolute bottom-0 left-0 w-full p-6">
                  <p className="text-primary font-mono text-xs tracking-widest mb-1">{role}</p>
                  <h3 className="text-white font-display font-bold text-3xl uppercase italic">PLAYER {i+1}</h3>
                </div>
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none mix-blend-overlay" />
              </div>
            ))}
          </div>
          
          <div className="flex justify-center mt-12">
            <Link href="/team">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-black font-display font-bold tracking-wider px-8">
                {t("roster.meet")}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* MERCH / STORE SECTION */}
      <section className="py-24 relative">
        <div className="absolute inset-0">
          <img src="/images/merch-bg.jpg" alt="Merch BG" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-background/80" />
        </div>

        <div className="container relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 bg-card/50 backdrop-blur-md border border-white/10 p-12 clip-corner-both">
            <div className="flex-1">
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                {t("merch.title")} <br/><span className="text-primary">{t("merch.title_accent")}</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-md">
                {t("merch.desc")}
              </p>
              <Link href="/store">
                <Button className="bg-white text-black hover:bg-primary hover:text-black font-display font-bold text-lg px-8 py-6 clip-corner-br">
                  <ShoppingBag className="mr-2" /> {t("merch.visit")}
                </Button>
              </Link>
            </div>
            
            <div className="flex-1 flex justify-center relative">
              <div className="relative w-64 h-64 md:w-80 md:h-80 bg-black/50 border border-primary/30 flex items-center justify-center group cursor-pointer">
                <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors" />
                <span className="text-white/20 font-display font-bold text-4xl group-hover:text-primary transition-colors">JERSEY 2025</span>
                
                {/* Decorative corners */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS TEASER */}
      <section className="py-24 bg-black border-t border-white/5">
        <div className="container text-center">
          <h2 className="text-4xl font-bold text-white mb-12">
            <span className="text-primary">///</span> {t("highlights.title_home")}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="aspect-video bg-card border border-white/10 relative group cursor-pointer overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center z-10">
                <div className="w-16 h-16 rounded-full bg-primary/80 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="fill-black text-black ml-1" />
                </div>
              </div>
              <img src="/images/hero-bg.jpg" className="w-full h-full object-cover opacity-50 group-hover:opacity-80 transition-opacity" alt="Video Thumbnail" />
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black to-transparent">
                <p className="text-white font-display font-bold text-lg text-left">{t("video.ace")}</p>
              </div>
            </div>
            
            <div className="aspect-video bg-card border border-white/10 relative group cursor-pointer overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center z-10">
                <div className="w-16 h-16 rounded-full bg-primary/80 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="fill-black text-black ml-1" />
                </div>
              </div>
              <img src="/images/hero-bg.jpg" className="w-full h-full object-cover opacity-50 group-hover:opacity-80 transition-opacity" alt="Video Thumbnail" />
              <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black to-transparent">
                <p className="text-white font-display font-bold text-lg text-left">{t("video.grand_final")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function MatchCard({ status, team1, team2, score, map, date, win, isUpcoming, t }: any) {
  return (
    <div className="bg-card border border-white/5 p-6 hover:border-primary/50 transition-colors group relative overflow-hidden">
      {/* Status Badge */}
      <div className={`absolute top-0 right-0 px-3 py-1 text-xs font-bold font-mono ${isUpcoming ? 'bg-primary text-black' : 'bg-white/10 text-white'}`}>
        {status}
      </div>
      
      <div className="flex items-center justify-between mt-4 mb-6">
        <div className="text-center w-1/3">
          <div className="w-12 h-12 bg-white/5 rounded-full mx-auto mb-2 flex items-center justify-center font-bold text-white border border-white/10">
            {team1[0]}
          </div>
          <span className="font-display font-bold text-xl text-white">{team1}</span>
        </div>
        
        <div className="text-center w-1/3">
          <div className={`text-2xl font-teko font-bold tracking-widest ${win ? 'text-green-500' : isUpcoming ? 'text-white' : 'text-red-500'}`}>
            {score}
          </div>
          <div className="text-xs text-muted-foreground font-mono mt-1">{map}</div>
        </div>
        
        <div className="text-center w-1/3">
          <div className="w-12 h-12 bg-white/5 rounded-full mx-auto mb-2 flex items-center justify-center font-bold text-white border border-white/10">
            {team2[0]}
          </div>
          <span className="font-display font-bold text-xl text-white">{team2}</span>
        </div>
      </div>
      
      <div className="border-t border-white/5 pt-4 flex justify-between items-center">
        <span className="text-xs text-muted-foreground font-mono">{date}</span>
        <span className="text-xs text-primary font-bold cursor-pointer group-hover:underline">{t("matches.details")}</span>
      </div>
    </div>
  );
}
