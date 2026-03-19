import { motion } from "framer-motion";
import eidBg1 from "@/assets/eid-card-bg-1.jpg";
import eidBg2 from "@/assets/eid-card-bg-2.jpg";
import eidBg3 from "@/assets/eid-card-bg-3.jpg";
import { useLanguage } from "@/lib/LanguageContext";

const templates = [eidBg1, eidBg2, eidBg3];

interface Props {
  senderName?: string;
  employeeName: string;
  companyName: string;
  message: string;
  template: number;
  className?: string;
}

const EidCardPreview = ({ senderName, employeeName, companyName, message, template, className = "" }: Props) => {
  const { lang, t } = useLanguage();
  const bg = templates[template] || templates[0];
  const isLight = template === 2;

  // Shadow style for dark backgrounds to ensure readability
  const textShadowStyle = isLight 
    ? { textShadow: '0 1px 2px rgba(0,0,0,0.1)' } 
    : { textShadow: '0 2px 10px rgba(0,0,0,0.5)' };

  const nameGlowStyle = isLight
    ? { textShadow: '0 2px 4px rgba(0,0,0,0.1)' }
    : { textShadow: '0 0 15px rgba(212, 160, 23, 0.4), 0 2px 10px rgba(0,0,0,0.5)' };

  return (
    <motion.div
      className={`relative overflow-hidden rounded-2xl shadow-gold aspect-[3/4] w-full max-w-[350px] mx-auto ${className}`}
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
      layout
    >
      <img src={bg} alt="Background" className="absolute inset-0 w-full h-full object-cover text-transparent" />
      
      {/* Overlay to ensure readability if background is too busy */}
      <div className={`absolute inset-0 bg-black/5 pointer-events-none`} />

      <div className={`absolute inset-0 flex flex-col items-center justify-between p-[8%] text-center ${lang === 'en' ? 'ltr' : 'rtl'}`}>
        
        {/* Top Section - Title (Pushed down to avoid overlap with moon) */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="w-full pt-[35%] md:pt-[38%] lg:pt-[40%]"
        >
          <h2
            className={`font-display opacity-95 ${isLight ? 'text-eid-navy' : 'text-gradient-gold'}`}
            style={{ 
              ...textShadowStyle,
              fontSize: 'clamp(14px, 4vw, 20px)'
            }}
          >
            {lang === 'ar' ? "عيد مبارك" : "Eid Mubarak"}
          </h2>
          <div
            className={`w-10 h-0.5 mx-auto mt-2 md:mt-4 ${isLight ? 'bg-eid-gold/40' : 'bg-primary/40'}`}
          />
        </motion.div>

        {/* Middle Section - Name and Message */}
        <div className="w-full flex-1 flex flex-col items-center justify-center py-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="w-full mb-3 md:mb-6"
          >
            <p 
              className={`font-bold tracking-tight px-1 leading-tight ${isLight ? 'text-eid-navy' : 'text-foreground'}`}
              style={{
                ...nameGlowStyle,
                fontSize: 'clamp(20px, 5vw, 32px)'
              }}
            >
              {employeeName || (lang === 'ar' ? "اسم الموظف" : "Employee Name")}
            </p>
          </motion.div>

          <motion.p
            className={`leading-relaxed max-w-[90%] px-1 line-clamp-5 ${isLight ? 'text-eid-navy/80' : 'text-foreground/90'}`}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            style={{
              ...textShadowStyle,
              fontSize: 'clamp(12px, 3.5vw, 16px)',
              lineHeight: '1.6'
            }}
            key={message}
          >
            {message || (lang === 'ar' ? "رسالة تهنئة" : "Happy Eid to you and your family!")}
          </motion.p>
        </div>
        
        {/* Bottom Section - Sender and Company */}
        <div className="w-full pb-2 md:pb-4 space-y-1">
          {senderName && (
            <motion.p
              className={`font-medium tracking-widest ${isLight ? 'text-eid-navy/60' : 'text-primary/80'}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              style={{
                ...textShadowStyle,
                fontSize: 'clamp(9px, 2.5vw, 12px)'
              }}
            >
              <span className="opacity-60">{lang === 'ar' ? 'من: ' : 'From: '}</span>
              {senderName}
            </motion.p>
          )}
          <motion.p
            className={`font-bold uppercase tracking-widest opacity-70 ${isLight ? 'text-eid-navy' : 'text-muted-foreground'}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            style={{
              ...textShadowStyle,
              fontSize: 'clamp(10px, 3vw, 14px)'
            }}
          >
            {companyName || (lang === 'ar' ? "اسم الشركة" : "Company Name")}
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
};

export default EidCardPreview;
