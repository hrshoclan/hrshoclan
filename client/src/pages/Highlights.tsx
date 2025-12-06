import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Play } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Highlights() {
  const { t } = useLanguage();
  const videos = [
    { id: 1, title: t("video.highlights"), duration: "12:45", views: "1.2M", image: "/images/hero-bg.jpg" },
    { id: 2, title: t("video.masterclass"), duration: "08:20", views: "850K", image: "/images/hero-bg.jpg" },
    { id: 3, title: t("video.awp"), duration: "10:15", views: "2.1M", image: "/images/hero-bg.jpg" },
    { id: 4, title: t("video.clutch"), duration: "05:30", views: "500K", image: "/images/hero-bg.jpg" },
    { id: 5, title: t("video.bootcamp"), duration: "24:10", views: "300K", image: "/images/hero-bg.jpg" },
    { id: 6, title: t("video.funny"), duration: "15:00", views: "1.5M", image: "/images/hero-bg.jpg" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <div className="pt-32 pb-12 container">
        <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-12">
          {t("highlights.title")} <span className="text-primary">{t("highlights.title_accent")}</span>
        </h1>

        {/* Featured Video */}
        <div className="mb-16 relative group cursor-pointer">
          <div className="aspect-video w-full bg-black border border-white/10 relative overflow-hidden clip-corner-both">
            <img src="/images/hero-bg.jpg" alt="Featured" className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 bg-primary/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-[0_0_30px_rgba(255,122,0,0.5)]">
                <Play size={40} className="fill-black text-black ml-2" />
              </div>
            </div>
            
            <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black via-black/80 to-transparent">
              <span className="bg-primary text-black text-xs font-bold px-2 py-1 mb-2 inline-block">{t("highlights.featured")}</span>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-2">{t("highlights.episode")}</h2>
              <p className="text-muted-foreground max-w-2xl">{t("highlights.episode_desc")}</p>
            </div>
          </div>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <div key={video.id} className="group cursor-pointer">
              <div className="aspect-video bg-card border border-white/10 relative overflow-hidden mb-3 clip-corner-br">
                <img src={video.image} alt={video.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-90 transition-opacity" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                    <Play size={20} className="fill-black text-black ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs font-mono px-1.5 py-0.5">
                  {video.duration}
                </div>
              </div>
              
              <h3 className="font-display font-bold text-lg text-white group-hover:text-primary transition-colors line-clamp-2">
                {video.title}
              </h3>
              <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono mt-1">
                <span>{video.views} {t("highlights.views")}</span>
                <span>•</span>
                <span>2 {t("highlights.days_ago")}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
