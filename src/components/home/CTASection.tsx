import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="section-padding bg-gradient-subtle relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, hsl(var(--foreground)) 1px, transparent 1px)`,
            backgroundSize: '30px 30px',
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-headline text-foreground mb-6">
            جاهزون للبدء في
            <span className="text-primary"> رحلة التحول؟</span>
          </h2>
          <p className="text-body-lg text-muted-foreground mb-10 max-w-xl mx-auto">
            تواصلوا معنا اليوم واكتشفوا كيف يمكننا مساعدتكم في تحقيق أهدافكم التنموية
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link to="/contact">
              <Button variant="hero" size="xl">
                تواصل معنا الآن
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/case-studies">
              <Button variant="outline" size="xl">
                شاهد قصص النجاح
              </Button>
            </Link>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-10 text-muted-foreground">
            <a href="mailto:info@afaaq.org" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Mail className="w-4 h-4" />
              <span className="text-sm">info@afaaq.org</span>
            </a>
            <a href="tel:+966500000000" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Phone className="w-4 h-4" />
              <span className="text-sm" dir="ltr">+966 50 000 0000</span>
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">المملكة العربية السعودية</span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}