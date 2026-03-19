import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Users, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import EidCardPreview from "@/components/EidCardPreview";
import EidStars from "@/components/EidStars";
import { saveCard, getTemplatePopularity, encodeCardData } from "@/lib/cardStore";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/lib/LanguageContext";
import { LanguageSwitcherFloating } from "@/components/LanguageSwitcher";

import eidBg1 from "@/assets/eid-card-bg-1.jpg";
import eidBg2 from "@/assets/eid-card-bg-2.jpg";
import eidBg3 from "@/assets/eid-card-bg-3.jpg";

const initialTemplates = [
  { id: 0, img: eidBg1, nameAr: "ليلة ذهبية", nameEn: "Golden Night" },
  { id: 1, img: eidBg2, nameAr: "بنفسجي ملكي", nameEn: "Royal Purple" },
  { id: 2, img: eidBg3, nameAr: "أبيض كلاسيكي", nameEn: "Classic White" },
];

const CreateCard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { t, lang } = useLanguage();
  
  const defaultMessages = useMemo(() => [
    t("msg1"),
    t("msg2"),
    t("msg3"),
  ], [t]);

  const [senderName, setSenderName] = useState("");
  const [employeeName, setEmployeeName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [message, setMessage] = useState("");
  const [template, setTemplate] = useState(0);

  useEffect(() => {
    setMessage(defaultMessages[0]);
  }, [defaultMessages]);

  const popularity = useMemo(() => getTemplatePopularity(), []);
  
  const sortedTemplates = useMemo(() => {
    return [...initialTemplates].sort((a, b) => 
      (popularity[b.id.toString()] || 0) - (popularity[a.id.toString()] || 0)
    );
  }, [popularity]);

  const maxPopularity = useMemo(() => {
    return Math.max(...Object.values(popularity));
  }, [popularity]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !employeeName.trim() || !companyName.trim()) {
      toast({ title: t("fillAllFields"), variant: "destructive" });
      return;
    }
    const card = saveCard({ senderName, employeeName, companyName, message, template });
    const encoded = encodeCardData(card);
    navigate(`/card/${card.slug}?d=${encoded}`);
  };

  return (
    <div className="min-h-screen bg-gradient-eid relative overflow-x-hidden">
      <EidStars />
      <LanguageSwitcherFloating />
      
      {/* Header */}
      <div className="container mx-auto px-4 py-4 md:py-6">
        <Button variant="ghost" onClick={() => navigate("/")} className="text-primary hover:text-eid-gold-light h-10">
          {lang === 'ar' ? <ArrowRight className="ms-2 w-4 h-4" /> : <ArrowLeft className="me-2 w-4 h-4" />}
          {t("backToHome")}
        </Button>
      </div>

      <div className="container mx-auto px-4 pb-12 md:pb-20">
        <motion.h1
          className="text-2xl md:text-4xl font-display text-gradient-gold text-center mb-8 md:mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {t("createCard")}
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
          {/* Live preview (Top on mobile, Left on desktop) */}
          <motion.div
            className="flex flex-col items-center lg:sticky lg:top-10 h-fit"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="text-lg md:text-xl font-bold text-primary mb-4 md:mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              {t("livePreview")}
            </h2>
            <EidCardPreview
              senderName={senderName}
              employeeName={employeeName}
              companyName={companyName}
              message={message}
              template={template}
            />
          </motion.div>

          {/* Form (Bottom on mobile, Right on desktop) */}
          <motion.form
            onSubmit={handleSubmit}
            className="space-y-6 bg-gradient-card border border-gold/30 rounded-2xl p-5 md:p-8 shadow-gold-sm h-fit"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label className="text-sm font-medium">{t("senderName")}</Label>
                <Input
                  value={senderName}
                  onChange={e => setSenderName(e.target.value)}
                  placeholder={t("writeYourName")}
                  className="bg-muted border-gold/50 text-foreground h-11 md:h-12"
                  maxLength={100}
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium">{t("employeeName")}</Label>
                <Input
                  value={employeeName}
                  onChange={e => setEmployeeName(e.target.value)}
                  placeholder={t("writeEmployeeName")}
                  className="bg-muted border-gold/50 text-foreground h-11 md:h-12"
                  maxLength={100}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium">{t("companyName")}</Label>
              <Input
                value={companyName}
                onChange={e => setCompanyName(e.target.value)}
                placeholder={t("writeCompanyName")}
                className="bg-muted border-gold/50 text-foreground h-11 md:h-12"
                maxLength={100}
              />
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium">{t("greetingMessage")}</Label>
              <Textarea
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder={t("writeGreeting")}
                className="bg-muted border-gold/50 text-foreground min-h-[100px] md:min-h-[120px]"
                maxLength={500}
              />
              <div className="flex flex-wrap gap-2 mt-2">
                {defaultMessages.map((m, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setMessage(m)}
                    className={`text-[10px] md:text-xs px-3 py-2 rounded-full border transition-all ${
                      message === m 
                        ? "bg-primary text-primary-foreground border-primary" 
                        : "border-gold/40 text-primary hover:bg-primary/10"
                    }`}
                  >
                    {lang === 'ar' ? `رسالة ${i + 1}` : `Msg ${i + 1}`}
                  </button>
                ))}
              </div>
            </div>

            {/* Template selection */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <Label className="text-sm font-medium">{t("selectTemplate")}</Label>
                <span className="text-[10px] text-muted-foreground bg-primary/5 px-2 py-0.5 rounded-full border border-gold/10">
                  {t("popSort")}
                </span>
              </div>
              
              {/* Responsive Container: Scroll on mobile, Grid on desktop */}
              <div className="flex overflow-x-auto pb-4 gap-4 no-scrollbar -mx-1 px-1 lg:grid lg:grid-cols-3 lg:overflow-x-visible lg:pb-0">
                {sortedTemplates.map((t_item) => {
                  const count = popularity[t_item.id.toString()] || 0;
                  const isTrending = count === maxPopularity && count > 0;
                  
                  return (
                    <button
                      key={t_item.id}
                      type="button"
                      onClick={() => setTemplate(t_item.id)}
                      className={`relative rounded-xl overflow-hidden aspect-[3/4] border-2 transition-all flex-none w-[110px] md:w-auto lg:w-full ${
                        template === t_item.id ? "border-primary shadow-gold scale-[1.02] z-10" : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img src={t_item.img} alt={lang === 'ar' ? t_item.nameAr : t_item.nameEn} className="w-full h-full object-cover text-transparent" />
                      
                      {/* Popularity Badge */}
                      <div className={`absolute top-1.5 ${lang === 'ar' ? 'left-1.5' : 'right-1.5'} bg-black/60 backdrop-blur-sm text-[9px] text-white px-1.5 py-0.5 rounded-md flex items-center gap-1`}>
                        {isTrending ? <Flame className="w-2.5 h-2.5 text-orange-400 fill-orange-400" /> : <Users className="w-2.5 h-2.5" />}
                        {count}
                      </div>

                      {isTrending && (
                        <div className={`absolute top-0 ${lang === 'ar' ? 'right-0 rounded-bl-md' : 'left-0 rounded-br-md'} bg-primary text-[7px] font-bold text-white px-1 py-0.5 uppercase`}>
                          {t("trending")}
                        </div>
                      )}

                      <div className="absolute bottom-0 inset-x-0 bg-background/90 py-1 text-[9px] text-center text-foreground font-medium">
                        {lang === 'ar' ? t_item.nameAr : t_item.nameEn}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
            <Button
              type="submit"
              size="lg"
              className="w-full h-12 md:h-14 bg-primary text-primary-foreground hover:bg-eid-gold-light shadow-gold font-bold text-lg rounded-xl mt-4"
            >
              {t("generateCard")}
            </Button>
          </motion.form>
        </div>
      </div>
    </div>
  );
};

export default CreateCard;
