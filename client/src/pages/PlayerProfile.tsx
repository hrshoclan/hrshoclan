import { useRoute } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { Twitter, Twitch, MessageCircle, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

// Player data structure
const playersData = {
  nexus: {
    id: 1,
    nickname: "NEXUS",
    fullName: "Alexei Volkov",
    role: "IGL / Rifler",
    country: "RU",
    image: "/images/player-placeholder.jpg",
    joinDate: "2021",
    social: {
      twitter: "https://twitter.com",
      twitch: "https://twitch.tv",
      discord: "https://discord.gg"
    },
    stats: {
      kd: 1.24,
      adr: 89.2,
      rating: 1.18,
      headshots: 42,
      clutches: 18,
      ace: 5
    },
    achievements: [
      { title: "Tournament Champion", event: "Eastern Europe Championship 2024", date: "2024-06-15" },
      { title: "MVP", event: "Regional Qualifier", date: "2024-05-20" },
      { title: "Best IGL", event: "Community Awards 2023", date: "2023-12-10" },
      { title: "Top Fragger", event: "Spring Series 2024", date: "2024-03-25" }
    ],
    matchHistory: [
      { opponent: "Team Alpha", result: "WIN", score: "16-8", date: "2024-12-05", map: "Mirage", kd: "24-12" },
      { opponent: "Team Beta", result: "LOSS", score: "14-16", date: "2024-12-03", map: "Inferno", kd: "18-16" },
      { opponent: "Team Gamma", result: "WIN", score: "16-10", date: "2024-12-01", map: "Dust2", kd: "22-14" },
      { opponent: "Team Delta", result: "WIN", score: "16-7", date: "2024-11-29", map: "Nuke", kd: "26-10" },
      { opponent: "Team Epsilon", result: "LOSS", score: "12-16", date: "2024-11-27", map: "Vertigo", kd: "16-18" },
      { opponent: "Team Zeta", result: "WIN", score: "16-9", date: "2024-11-25", map: "Ancient", kd: "23-13" }
    ]
  },
  phantom: {
    id: 2,
    nickname: "PHANTOM",
    fullName: "Dmitry Sokolov",
    role: "AWPer",
    country: "RU",
    image: "/images/player-placeholder.jpg",
    joinDate: "2021",
    social: {
      twitter: "https://twitter.com",
      twitch: "https://twitch.tv",
      discord: "https://discord.gg"
    },
    stats: {
      kd: 1.42,
      adr: 95.8,
      rating: 1.28,
      headshots: 58,
      clutches: 12,
      ace: 3
    },
    achievements: [
      { title: "Best AWPer", event: "Eastern Europe Championship 2024", date: "2024-06-15" },
      { title: "Ace Master", event: "Regional Qualifier", date: "2024-05-20" },
      { title: "Sniper Elite", event: "Community Awards 2023", date: "2023-12-10" }
    ],
    matchHistory: [
      { opponent: "Team Alpha", result: "WIN", score: "16-8", date: "2024-12-05", map: "Mirage", kd: "28-10" },
      { opponent: "Team Beta", result: "LOSS", score: "14-16", date: "2024-12-03", map: "Inferno", kd: "20-15" },
      { opponent: "Team Gamma", result: "WIN", score: "16-10", date: "2024-12-01", map: "Dust2", kd: "25-12" },
      { opponent: "Team Delta", result: "WIN", score: "16-7", date: "2024-11-29", map: "Nuke", kd: "30-8" },
      { opponent: "Team Epsilon", result: "LOSS", score: "12-16", date: "2024-11-27", map: "Vertigo", kd: "18-17" }
    ]
  },
  striker: {
    id: 3,
    nickname: "STRIKER",
    fullName: "Ivan Petrov",
    role: "Entry Fragger",
    country: "RU",
    image: "/images/player-placeholder.jpg",
    joinDate: "2022",
    social: {
      twitter: "https://twitter.com",
      twitch: "https://twitch.tv",
      discord: "https://discord.gg"
    },
    stats: {
      kd: 1.38,
      adr: 92.5,
      rating: 1.25,
      headshots: 51,
      clutches: 14,
      ace: 4
    },
    achievements: [
      { title: "Entry Specialist", event: "Eastern Europe Championship 2024", date: "2024-06-15" },
      { title: "Aggressive Play Award", event: "Regional Qualifier", date: "2024-05-20" }
    ],
    matchHistory: [
      { opponent: "Team Alpha", result: "WIN", score: "16-8", date: "2024-12-05", map: "Mirage", kd: "26-11" },
      { opponent: "Team Beta", result: "LOSS", score: "14-16", date: "2024-12-03", map: "Inferno", kd: "19-15" },
      { opponent: "Team Gamma", result: "WIN", score: "16-10", date: "2024-12-01", map: "Dust2", kd: "24-13" }
    ]
  },
  ghost: {
    id: 4,
    nickname: "GHOST",
    fullName: "Sergey Ivanov",
    role: "Lurker",
    country: "RU",
    image: "/images/player-placeholder.jpg",
    joinDate: "2022",
    social: {
      twitter: "https://twitter.com",
      twitch: "https://twitch.tv",
      discord: "https://discord.gg"
    },
    stats: {
      kd: 1.31,
      adr: 87.9,
      rating: 1.21,
      headshots: 45,
      clutches: 16,
      ace: 2
    },
    achievements: [
      { title: "Map Control Master", event: "Eastern Europe Championship 2024", date: "2024-06-15" }
    ],
    matchHistory: [
      { opponent: "Team Alpha", result: "WIN", score: "16-8", date: "2024-12-05", map: "Mirage", kd: "23-13" },
      { opponent: "Team Beta", result: "LOSS", score: "14-16", date: "2024-12-03", map: "Inferno", kd: "17-16" }
    ]
  },
  titan: {
    id: 5,
    nickname: "TITAN",
    fullName: "Maxim Popov",
    role: "Support",
    country: "RU",
    image: "/images/player-placeholder.jpg",
    joinDate: "2023",
    social: {
      twitter: "https://twitter.com",
      twitch: "https://twitch.tv",
      discord: "https://discord.gg"
    },
    stats: {
      kd: 1.15,
      adr: 82.3,
      rating: 1.12,
      headshots: 38,
      clutches: 10,
      ace: 1
    },
    achievements: [
      { title: "Team Player Award", event: "Regional Qualifier", date: "2024-05-20" }
    ],
    matchHistory: [
      { opponent: "Team Alpha", result: "WIN", score: "16-8", date: "2024-12-05", map: "Mirage", kd: "20-14" }
    ]
  }
};

export default function PlayerProfile() {
  const [match, params] = useRoute("/player/:playerName");
  const { t } = useLanguage();

  if (!match) {
    return null;
  }

  const playerKey = (params?.playerName || "").toLowerCase();
  const player = playersData[playerKey as keyof typeof playersData];

  if (!player) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <div className="pt-32 pb-12 container text-center">
          <h1 className="text-4xl font-display font-bold text-white mb-4">Player Not Found</h1>
          <Link href="/team" className="text-primary hover:underline font-mono">
            ← Back to Team
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const winRate = player.matchHistory.filter(m => m.result === "WIN").length;
  const totalMatches = player.matchHistory.length;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <div className="pt-32 pb-12 container">
        {/* Back Button */}
        <Link href="/team" className="inline-flex items-center gap-2 text-primary hover:text-white transition-colors mb-8 font-mono text-sm">
          <ArrowLeft size={16} />
          Back to Team
        </Link>

        {/* Player Header */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Player Image & Info */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-white/5 overflow-hidden clip-corner-tl mb-6">
              <img 
                src={player.image} 
                alt={player.nickname} 
                className="w-full h-auto aspect-[3/4] object-cover"
              />
            </div>
            
            <div className="space-y-4">
              {/* Social Links */}
              <div className="bg-card border border-white/5 p-4 clip-corner-br">
                <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-3">Follow</p>
                <div className="flex gap-2">
                  <a 
                    href={player.social.twitter} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex-1 h-10 bg-black/50 border border-white/20 text-white flex items-center justify-center hover:bg-primary hover:text-black hover:border-primary transition-colors"
                  >
                    <Twitter size={18} />
                  </a>
                  <a 
                    href={player.social.twitch} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex-1 h-10 bg-black/50 border border-white/20 text-white flex items-center justify-center hover:bg-primary hover:text-black hover:border-primary transition-colors"
                  >
                    <Twitch size={18} />
                  </a>
                  <a 
                    href={player.social.discord} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex-1 h-10 bg-black/50 border border-white/20 text-white flex items-center justify-center hover:bg-primary hover:text-black hover:border-primary transition-colors"
                  >
                    <MessageCircle size={18} />
                  </a>
                </div>
              </div>

              {/* Join Date */}
              <div className="bg-card border border-white/5 p-4 clip-corner-tl">
                <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-1">Joined</p>
                <p className="text-2xl font-display font-bold text-white">{player.joinDate}</p>
              </div>
            </div>
          </div>

          {/* Player Stats */}
          <div className="lg:col-span-2">
            {/* Header */}
            <div className="mb-8">
              <p className="text-primary font-mono text-sm uppercase tracking-widest mb-2">{player.role}</p>
              <h1 className="text-6xl md:text-7xl font-display font-bold text-white italic mb-2">{player.nickname}</h1>
              <p className="text-xl text-muted-foreground font-body">{player.fullName}</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <StatCard label="K/D Ratio" value={player.stats.kd.toFixed(2)} />
              <StatCard label="ADR" value={player.stats.adr.toFixed(1)} />
              <StatCard label="Rating" value={player.stats.rating.toFixed(2)} />
              <StatCard label="Headshots" value={player.stats.headshots.toString()} />
              <StatCard label="Clutches" value={player.stats.clutches.toString()} />
              <StatCard label="Aces" value={player.stats.ace.toString()} />
            </div>
          </div>
        </div>

        {/* Achievements Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-display font-bold text-white mb-6">
            Achievements & <span className="text-primary">Awards</span>
          </h2>
          
          {player.achievements.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {player.achievements.map((achievement, idx) => (
                <div key={idx} className="bg-card border border-white/5 p-6 clip-corner-br hover:border-primary/50 transition-colors group">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-display font-bold text-white group-hover:text-primary transition-colors">{achievement.title}</h3>
                    <span className="text-xs font-mono text-primary">{achievement.date}</span>
                  </div>
                  <p className="text-muted-foreground text-sm font-body">{achievement.event}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">No achievements yet</p>
          )}
        </div>

        {/* Match History Section */}
        <div>
          <h2 className="text-3xl font-display font-bold text-white mb-6">
            Match <span className="text-primary">History</span>
          </h2>

          <div className="space-y-3">
            {player.matchHistory.map((match, idx) => (
              <div key={idx} className="bg-card border border-white/5 p-4 clip-corner-br hover:border-primary/50 transition-colors group">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`px-3 py-1 text-xs font-bold font-mono ${
                        match.result === "WIN" 
                          ? "bg-green-500/20 text-green-400 border border-green-500/50" 
                          : "bg-red-500/20 text-red-400 border border-red-500/50"
                      }`}>
                        {match.result}
                      </span>
                      <span className="text-primary font-mono text-sm">{match.map}</span>
                      <span className="text-muted-foreground text-xs font-mono">{match.date}</span>
                    </div>
                    <p className="text-white font-display font-bold">{match.opponent}</p>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-white font-display font-bold text-lg">{match.score}</p>
                    <p className="text-muted-foreground text-xs font-mono">{match.kd}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-card border border-white/5 p-4 clip-corner-br hover:border-primary/50 transition-colors">
      <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-2">{label}</p>
      <p className="text-3xl font-display font-bold text-primary">{value}</p>
    </div>
  );
}
