import { useEffect, useRef, useState } from "react";
import { useParams, Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { toPng } from "html-to-image";
import { QRCodeSVG } from "qrcode.react";
import { Download, Share2, ArrowRight, ArrowLeft, QrCode, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import EidCardPreview from "@/components/EidCardPreview";
import EidStars from "@/components/EidStars";
import { getCardBySlug, decodeCardData, type CardData } from "@/lib/cardStore";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/lib/LanguageContext";
import { LanguageSwitcherFloating } from "@/components/LanguageSwitcher";

type ActionType = "download" | "share" | "whatsapp" | "qr" | null;

const CardView = () => {
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const { t, lang } = useLanguage();
  const [card, setCard] = useState<CardData | undefined>(undefined);
  const [isLoadingCard, setIsLoadingCard] = useState(true);
  const cardRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const [showQR, setShowQR] = useState(false);

  useEffect(() => {
    const fetchCard = async () => {
      setIsLoadingCard(true);
      const params = new URLSearchParams(location.search);
      const encodedData = params.get('d');
      
      if (encodedData) {
        const decoded = decodeCardData(encodedData);
        if (decoded) {
          setCard(decoded as CardData);
          setIsLoadingCard(false);
          return;
        }
      }

      if (slug) {
        const data = await getCardBySlug(slug);
        if (data) {
          setCard(data);
          setIsLoadingCard(false);
          return;
        }
      }

      setIsLoadingCard(false);
    };
    fetchCard();
  }, [slug, location.search]);

  useEffect(() => {
    if (!card) return;
    const timer = setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#d4a017", "#2d8a5e", "#1a1a3e", "#ffffff"],
      });
    }, 500);
    return () => clearTimeout(timer);
  }, [card]);

  if (isLoadingCard) {
    return (
      <div className="min-h-screen bg-gradient-eid flex items-center justify-center text-center p-4">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-12 h-12 text-primary animate-spin" />
          <p className="text-xl font-display text-gradient-gold">{t("loading")}</p>
        </div>
      </div>
    );
  }

  if (!card) {
    return (
      <div className="min-h-screen bg-gradient-eid flex items-center justify-center text-center p-4">
        <div className="bg-gradient-card border border-gold p-8 rounded-2xl shadow-gold max-w-sm">
          <h1 className="text-3xl font-display text-gradient-gold mb-4">{t("notFound")}</h1>
          <p className="text-muted-foreground mb-6">{t("notFoundDesc")}</p>
          <Link to="/">
            <Button className="bg-primary text-primary-foreground hover:bg-eid-gold-light w-full">{t("backToHome")}</Button>
          </Link>
        </div>
      </div>
    );
  }

  const cardUrl = window.location.href;

  const handleDownload = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        style: { transform: 'none' }
      });

      if (dataUrl === "data:,") {
        throw new Error("Failed to generate image.");
      }

      const res = await fetch(dataUrl);
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.download = `eid-card-${card.employeeName}.png`;
      link.href = blobUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);

      toast({ title: t("successDownload") });
    } catch (err) {
      console.error("Download Error:", err);
      toast({ title: lang === 'ar' ? "حدث خطأ أثناء التحميل" : "Error during download", variant: "destructive" });
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: `${lang === 'ar' ? 'بطاقة عيد لـ' : 'Eid Card for'} ${card.employeeName}`,
      text: `${lang === 'ar' ? 'عيد مبارك يا' : 'Eid Mubarak'} ${card.employeeName}! 🌙`,
      url: cardUrl,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log("Error sharing", err);
      }
    } else {
      await navigator.clipboard.writeText(cardUrl);
      toast({ title: t("successCopy") });
    }
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(`${lang === 'ar' ? 'عيد مبارك يا' : 'Eid Mubarak'} ${card.employeeName}! 🌙✨ ${lang === 'ar' ? 'شاهد بطاقتك هنا:' : 'View your card here:'} ${cardUrl}`);
    window.open(`https://wa.me/?text=${text}`, "_blank");
  };

  const handleActionClick = (action: ActionType) => {
    switch (action) {
      case "download":
        handleDownload();
        break;
      case "share":
        handleShare();
        break;
      case "whatsapp":
        handleWhatsApp();
        break;
      case "qr":
        setShowQR(!showQR);
        break;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-eid relative overflow-x-hidden flex flex-col">
      <EidStars />
      <LanguageSwitcherFloating />
      
      <div className={`container mx-auto px-4 py-4 md:py-6 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
        <Link to="/">
          <Button variant="ghost" className="text-primary hover:text-eid-gold-light h-10">
            {lang === 'ar' ? <ArrowRight className="ms-2 w-4 h-4" /> : <ArrowLeft className="me-2 w-4 h-4" />}
            {t("home")}
          </Button>
        </Link>
      </div>

      <div className="container mx-auto px-4 pb-20 flex-1 flex flex-col items-center">
        <motion.h1
          className="text-2xl md:text-3xl font-display text-gradient-gold text-center mb-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {t("title")}
        </motion.h1>
        <motion.p
          className="text-muted-foreground text-center mb-8 px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {t("greetingFrom")} {card.senderName} — {card.companyName}
        </motion.p>

        <div ref={cardRef} className="w-full max-w-[350px] md:max-w-md shadow-2xl rounded-2xl overflow-hidden ring-4 ring-gold/20">
          <EidCardPreview
            employeeName={card.employeeName}
            companyName={card.companyName}
            message={card.message}
            template={card.template}
          />
        </div>

        {/* Actions - Mobile Full Width Stack */}
        <motion.div
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-row gap-3 w-full max-w-sm md:max-w-xl justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Button 
            onClick={() => handleActionClick("download")} 
            className="w-full h-12 md:px-8 bg-primary text-primary-foreground hover:bg-eid-gold-light rounded-xl flex items-center justify-center gap-2 border border-gold/30 font-bold"
          >
            <Download className="w-4 h-4" />
            {t("download")}
          </Button>
          <Button 
            onClick={() => handleActionClick("whatsapp")} 
            variant="outline" 
            className="w-full h-12 md:px-8 border-gold text-primary hover:bg-primary/10 rounded-xl font-bold"
          >
            {t("whatsapp")}
          </Button>
          <Button 
            onClick={() => handleActionClick("share")} 
            variant="outline" 
            className="w-full h-12 md:px-8 border-gold text-primary hover:bg-primary/10 rounded-xl flex items-center justify-center gap-2 font-bold"
          >
            <Share2 className="w-4 h-4" />
            {t("share")}
          </Button>
          <Button 
            onClick={() => handleActionClick("qr")} 
            variant="outline" 
            className="w-full h-12 md:px-8 border-gold text-primary hover:bg-primary/10 rounded-xl flex items-center justify-center gap-2 font-bold"
          >
            <QrCode className="w-4 h-4" />
            {t("qrCode")}
          </Button>
        </motion.div>

        {showQR && (
          <motion.div
            className="mt-8 bg-white p-6 rounded-2xl shadow-gold-sm border-2 border-gold"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <QRCodeSVG value={cardUrl} size={200} />
            <p className="text-center mt-4 text-xs font-bold text-primary">{t("scanningQR")}</p>
          </motion.div>
        )}
      </div>
      
      {/* Footer */}
      <footer className="py-8 text-center text-xs text-muted-foreground border-t border-gold/10 mt-auto">
        <p>© 2026 {t("footer")}</p>
      </footer>
    </div>
  );
};

export default CardView;
