import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, Gift, Share2, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import EidStars from "@/components/EidStars";
import EidCardPreview from "@/components/EidCardPreview";
import { useLanguage } from "@/lib/LanguageContext";
import { LanguageSwitcherFloating } from "@/components/LanguageSwitcher";
import heroBg from "@/assets/eid-hero-bg.jpg";

const Index = () => {
  const { t, lang } = useLanguage();

  const features = [
    { icon: Sparkles, title: t("feat1Title"), desc: t("feat1Desc") },
    { icon: Gift, title: t("feat2Title"), desc: t("feat2Desc") },
    { icon: Share2, title: t("feat3Title"), desc: t("feat3Desc") },
    { icon: Star, title: t("feat4Title"), desc: t("feat4Desc") },
  ];

  return (
    <div className="min-h-screen bg-gradient-eid overflow-x-hidden">
      <LanguageSwitcherFloating />
      
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-10">
        <img src={heroBg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-40 text-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background" />
        <EidStars />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 
              className="font-display leading-[1.1] mb-6 text-gradient-gold px-2"
              style={{ fontSize: 'clamp(32px, 8vw, 72px)' }}
            >
              {t("heroTitle1")}
              <br />
              {t("heroTitle2")}
            </h1>
            <p className="text-base md:text-xl text-foreground/70 max-w-2xl mx-auto mb-10 px-4">
              {t("heroDesc")}
            </p>
            <Link to="/create">
              <Button
                size="lg"
                className="text-xl px-10 py-6 bg-primary text-primary-foreground hover:bg-eid-gold-light shadow-gold font-bold rounded-xl"
              >
                {t("createCard")}
              </Button>
            </Link>
          </motion.div>

          {/* Example card */}
          <motion.div
            className="mt-16 max-w-xs mx-auto scale-95 md:scale-100"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <EidCardPreview
              employeeName={lang === 'ar' ? "أحمد محمد" : "John Doe"}
              companyName={lang === 'ar' ? "شركة التقنية المتقدمة" : "Future Tech Co."}
              message={t("msg1")}
              template={0}
            />
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-3xl md:text-4xl font-display text-center text-gradient-gold mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {t("featuresTitle")}
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <motion.div
                key={i}
                className="bg-gradient-card border border-gold rounded-xl p-6 text-center shadow-gold-sm"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <f.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates Preview */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            className="text-3xl md:text-4xl font-display text-gradient-gold mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {t("templatesTitle")}
          </motion.h2>
          <p className="text-muted-foreground mb-12">{t("templatesDesc")}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[0, 1, 2].map((t_id) => (
              <motion.div
                key={t_id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: t_id * 0.15 }}
              >
                <EidCardPreview
                  employeeName={lang === 'ar' ? "اسم الموظف" : "Employee Name"}
                  companyName={lang === 'ar' ? "اسم الشركة" : "Company Name"}
                  message={lang === 'ar' ? "كل عام وأنتم بخير" : "Happy Eid!"}
                  template={t_id}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-display text-gradient-gold mb-6">{t("readyToDelight")}</h2>
          <Link to="/create">
            <Button
              size="lg"
              className="text-lg px-8 py-5 bg-primary text-primary-foreground hover:bg-eid-gold-light shadow-gold font-bold rounded-xl"
            >
              {t("startNow")}
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gold py-8 text-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} {t("footer")}</p>
      </footer>
    </div>
  );
};

export default Index;
