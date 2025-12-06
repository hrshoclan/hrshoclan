import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, MapPin, Trophy } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState } from "react";

export default function Matches() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<'upcoming' | 'live' | 'completed'>('upcoming');

  const allMatches = [
    // Upcoming matches
    { id: 1, event: "ESL PRO LEAGUE", team1: "HRSHO", team2: "G2", date: "TODAY 20:00", map: "BO3", tier: "S-TIER", status: "upcoming" as const },
    { id: 2, event: "BLAST PREMIER", team1: "HRSHO", team2: "VITALITY", date: "26 OCT 18:00", map: "BO3", tier: "S-TIER", status: "upcoming" as const },
    { id: 7, event: "REGIONAL QUALIFIER", team1: "HRSHO", team2: "ASTRALIS", date: "28 OCT 19:30", map: "BO3", tier: "A-TIER", status: "upcoming" as const },
    
    // Live matches
    { id: 8, event: "LIVE TOURNAMENT", team1: "HRSHO", team2: "FNATIC", date: "NOW LIVE", map: "BO5", tier: "S-TIER", status: "live" as const },
    
    // Completed matches
    { id: 3, event: "IEM COLOGNE", team1: "HRSHO", team2: "NAVI", score: "13 : 11", result: "WIN", map: "Mirage", status: "completed" as const },
    { id: 4, event: "IEM COLOGNE", team1: "HRSHO", team2: "FAZE", score: "09 : 13", result: "LOSS", map: "Nuke", status: "completed" as const },
    { id: 5, event: "MAJOR QUALIFIER", team1: "HRSHO", team2: "CLOUD9", score: "13 : 05", result: "WIN", map: "Ancient", status: "completed" as const },
    { id: 6, event: "MAJOR QUALIFIER", team1: "HRSHO", team2: "SPIRIT", score: "11 : 13", result: "LOSS", map: "Anubis", status: "completed" as const },
  ];

  const filteredMatches = allMatches.filter(match => match.status === activeFilter);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <div className="pt-32 pb-12 container">
        <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-12">
          {t("matches_page.title")} <span className="text-primary">{t("matches_page.title_accent")}</span>
        </h1>

        {/* Filter Buttons */}
        <div className="mb-12 flex gap-3 flex-wrap">
          <FilterButton 
            label="Upcoming" 
            isActive={activeFilter === 'upcoming'} 
            onClick={() => setActiveFilter('upcoming')}
          />
          <FilterButton 
            label="Live" 
            isActive={activeFilter === 'live'} 
            onClick={() => setActiveFilter('live')}
            isLive
          />
          <FilterButton 
            label="Completed" 
            isActive={activeFilter === 'completed'} 
            onClick={() => setActiveFilter('completed')}
          />
        </div>

        {/* Matches Display */}
        <div className="mb-16">
          {activeFilter === 'upcoming' && (
            <div>
              <h2 className="text-2xl font-display font-bold text-white mb-6 flex items-center gap-2">
                <Calendar className="text-primary" /> {t("matches_page.upcoming")}
              </h2>
              {filteredMatches.length > 0 ? (
                <div className="space-y-4">
                  {filteredMatches.map((match: any) => (
                    <div key={match.id} className="bg-card border border-white/5 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between hover:border-primary/50 transition-colors group relative overflow-hidden clip-corner-br">
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                      
                      <div className="flex flex-col md:flex-row items-center gap-8 flex-1">
                        <div className="text-center md:text-left">
                          <span className="text-xs font-mono text-primary tracking-widest block mb-1">{match.event}</span>
                          <span className="text-xs font-mono text-muted-foreground">{match.tier}</span>
                        </div>
                        
                        <div className="flex items-center gap-8 md:gap-16">
                          <div className="text-center">
                            <span className="font-display font-bold text-3xl text-white block">{match.team1}</span>
                          </div>
                          <div className="text-center">
                            <span className="font-teko font-bold text-4xl text-muted-foreground">VS</span>
                          </div>
                          <div className="text-center">
                            <span className="font-display font-bold text-3xl text-white block">{match.team2}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-6 md:mt-0 flex flex-col items-center md:items-end">
                        <span className="font-display font-bold text-xl text-white mb-1">{match.date}</span>
                        <span className="text-xs font-mono text-muted-foreground bg-white/5 px-2 py-1 rounded">{match.map}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <p>No upcoming matches</p>
                </div>
              )}
            </div>
          )}

          {activeFilter === 'live' && (
            <div>
              <h2 className="text-2xl font-display font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse" /> Live Now
              </h2>
              {filteredMatches.length > 0 ? (
                <div className="space-y-4">
                  {filteredMatches.map((match: any) => (
                    <div key={match.id} className="bg-card border border-red-500/50 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between hover:border-red-500 transition-colors group relative overflow-hidden clip-corner-br bg-red-500/5">
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500 opacity-100 animate-pulse" />
                      
                      <div className="flex flex-col md:flex-row items-center gap-8 flex-1">
                        <div className="text-center md:text-left">
                          <span className="text-xs font-mono text-red-500 tracking-widest block mb-1 animate-pulse">● LIVE</span>
                          <span className="text-xs font-mono text-muted-foreground">{match.event}</span>
                        </div>
                        
                        <div className="flex items-center gap-8 md:gap-16">
                          <div className="text-center">
                            <span className="font-display font-bold text-3xl text-white block">{match.team1}</span>
                          </div>
                          <div className="text-center">
                            <span className="font-teko font-bold text-4xl text-muted-foreground">VS</span>
                          </div>
                          <div className="text-center">
                            <span className="font-display font-bold text-3xl text-white block">{match.team2}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-6 md:mt-0 flex flex-col items-center md:items-end">
                        <span className="font-display font-bold text-xl text-red-500 mb-1 animate-pulse">{match.date}</span>
                        <span className="text-xs font-mono text-muted-foreground bg-white/5 px-2 py-1 rounded">{match.map}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <p>No live matches at the moment</p>
                </div>
              )}
            </div>
          )}

          {activeFilter === 'completed' && (
            <div>
              <h2 className="text-2xl font-display font-bold text-white mb-6 flex items-center gap-2">
                <Trophy className="text-primary" /> {t("matches_page.history")}
              </h2>
              {filteredMatches.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredMatches.map((match: any) => (
                    <div key={match.id} className="bg-card border border-white/5 p-6 flex items-center justify-between hover:bg-white/5 transition-colors">
                      <div>
                        <span className="text-xs font-mono text-muted-foreground block mb-2">{match.event}</span>
                        <div className="flex items-center gap-4">
                          <span className={`font-display font-bold text-xl ${match.result === 'WIN' ? 'text-white' : 'text-muted-foreground'}`}>{match.team1}</span>
                          <span className={`font-mono font-bold ${match.result === 'WIN' ? 'text-green-500' : 'text-red-500'}`}>{match.score}</span>
                          <span className={`font-display font-bold text-xl ${match.result === 'LOSS' ? 'text-white' : 'text-muted-foreground'}`}>{match.team2}</span>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <span className={`block font-bold font-mono text-sm mb-1 ${match.result === 'WIN' ? 'text-green-500' : 'text-red-500'}`}>
                          {t(match.result === 'WIN' ? 'matches_page.win' : 'matches_page.loss')}
                        </span>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground justify-end">
                          <MapPin size={12} /> {match.map}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <p>No completed matches</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  );
}

function FilterButton({ 
  label, 
  isActive, 
  onClick, 
  isLive = false 
}: { 
  label: string; 
  isActive: boolean; 
  onClick: () => void;
  isLive?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-3 font-display font-bold text-sm uppercase tracking-widest transition-all duration-200 clip-corner-br flex items-center gap-2 ${
        isActive
          ? isLive
            ? 'bg-red-500 text-black border border-red-500'
            : 'bg-primary text-black border border-primary'
          : 'bg-card border border-white/10 text-white hover:border-primary/50'
      }`}
    >
      {isLive && isActive && <span className="w-2 h-2 bg-black rounded-full animate-pulse" />}
      {label}
    </button>
  );
}
