import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  const languages: { code: Language; label: string }[] = [
    { code: "en", label: "EN" },
    { code: "ru", label: "RU" },
    { code: "et", label: "ET" },
  ];

  return (
    <div className="flex items-center gap-1 bg-black/30 backdrop-blur-sm border border-white/10 rounded-sm p-1">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => setLanguage(lang.code)}
          className={cn(
            "px-2 py-1 text-xs font-bold font-mono transition-all duration-200",
            language === lang.code
              ? "bg-primary text-black"
              : "text-muted-foreground hover:text-white"
          )}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
}
