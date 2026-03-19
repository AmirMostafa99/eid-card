import { useLanguage } from "@/lib/LanguageContext";
import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";
import { motion } from "framer-motion";

export const LanguageSwitcher = () => {
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex items-center gap-2 bg-black/20 backdrop-blur-md p-1 rounded-full border border-gold/20">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setLang("ar")}
        className={`rounded-full px-3 py-1 h-8 text-xs transition-all ${
          lang === "ar" 
            ? "bg-primary text-primary-foreground shadow-gold-sm font-bold" 
            : "text-foreground/60 hover:text-foreground"
        }`}
      >
        العربية
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setLang("en")}
        className={`rounded-full px-3 py-1 h-8 text-xs transition-all ${
          lang === "en" 
            ? "bg-primary text-primary-foreground shadow-gold-sm font-bold" 
            : "text-foreground/60 hover:text-foreground"
        }`}
      >
        English
      </Button>
    </div>
  );
};

export const LanguageSwitcherFloating = () => {
  const { lang, setLang } = useLanguage();

  return (
    <motion.div 
      className="fixed top-5 right-5 z-[9999] md:top-6 md:right-6"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05 }}
    >
      <Button
        variant="outline"
        size="sm"
        onClick={() => setLang(lang === "ar" ? "en" : "ar")}
        className="bg-background/90 backdrop-blur-md border border-gold text-primary hover:bg-primary/10 rounded-full font-bold shadow-gold-sm py-4 px-3 flex items-center gap-2"
      >
        <Globe className="w-4 h-4" />
        <span className="text-xs uppercase">{lang === "ar" ? "EN" : "AR"}</span>
      </Button>
    </motion.div>
  );
};
