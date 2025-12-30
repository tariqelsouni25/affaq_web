import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, Play, Users, Building2, Award, TrendingUp, Globe, Lightbulb, Target } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { value: "6", label: "مراكز متخصصة", icon: Building2 },
  { value: "100", label: "مشروع تنموي", suffix: "+", icon: TrendingUp },
  { value: "50", label: "شريك استراتيجي", suffix: "+", icon: Award },
  { value: "1000", label: "مستفيد", suffix: "+", icon: Users },
];

export function HeroSection() {
  return (
    <section className="hero min-h-[90vh] flex items-center justify-center pt-24 pb-12">
      {/* Soft Shadow Halo & Gradient Blob Background */}
      {/* Floating Icons Layer */}
      <div className="hero-icons">
        {[
          { Icon: Building2, style: { top: "12%", left: "8%", animationDelay: "-1s" } },
          { Icon: TrendingUp, style: { top: "18%", right: "10%", animationDelay: "-3s" } },
          { Icon: Users, style: { top: "55%", left: "12%", animationDelay: "-2s" } },
          { Icon: Award, style: { top: "62%", right: "14%", animationDelay: "-4s" } },
          { Icon: Globe, style: { top: "35%", left: "45%", animationDelay: "-2.5s" } },
          { Icon: Lightbulb, style: { top: "72%", left: "58%", animationDelay: "-3.5s" } },
          { Icon: Target, style: { top: "28%", left: "72%", animationDelay: "-1.5s" } },
          { Icon: Play, style: { top: "78%", right: "40%", animationDelay: "-2.2s" } },
        ].map((item, i) => (
          <div
            key={i}
            className="hero-icon"
            style={item.style}
          >
            <item.Icon />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-border shadow-sm mb-8 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-sm font-medium text-foreground/80">مؤسسة آفاق المستقبل للتنمية المستدامة</span>
          </motion.div>

          {/* Main Headline - H1 */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.15] mb-6 tracking-tight drop-shadow-sm"
          >
            <span className="text-foreground">نُحوّل الأفكار إلى</span>
            <br />
            <span className="bg-gradient-to-l from-primary via-[#1c7a72] to-accent bg-clip-text text-transparent">
              مشاريع تنموية ناجحة
            </span>
          </motion.h1>

          {/* Value Proposition - 2 lines max */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            نقدم حلولاً متكاملة في التنمية المجتمعية والتدريب الاحترافي واحتضان المشاريع الريادية
            <br className="hidden sm:block" />
            بأحدث التقنيات لبناء مستقبل مستدام للمجتمعات
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Link to="/contact">
              <Button size="lg" className="h-14 px-8 text-base font-semibold shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5">
                ابدأ مشروعك الآن
                <ArrowLeft className="w-5 h-5 mr-2" />
              </Button>
            </Link>
            <Link to="/services">
              <Button variant="outline" size="lg" className="h-14 px-8 text-base font-semibold border-2 bg-white/50 hover:bg-white transition-all duration-300 hover:border-primary/50">
                <Play className="w-4 h-4 ml-2" />
                استكشف خدماتنا
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* KPI Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 p-6 md:p-8 rounded-2xl bg-white shadow-card border border-border/50 hover:shadow-elevated transition-all duration-500">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center relative group"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                {/* Divider for desktop */}
                {index < stats.length - 1 && (
                  <div className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-12 bg-border/50" />
                )}

                {/* Icon */}
                {/* Icon */}
                <div className="card-icon mx-auto mb-3 transition-transform duration-300 group-hover:scale-110">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>

                {/* Value */}
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-1">
                  <span className="text-primary">{stat.suffix}</span>{stat.value}
                </div>

                {/* Label */}
                <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
