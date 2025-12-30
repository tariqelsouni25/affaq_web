import { motion } from "framer-motion";
import { 
  Target, 
  Users, 
  Lightbulb, 
  Handshake,
  CheckCircle2,
  Globe
} from "lucide-react";

const reasons = [
  {
    icon: Target,
    title: "رؤية واضحة",
    description: "منهجية مدروسة نحو مجتمع مستدام ومزدهر",
  },
  {
    icon: Lightbulb,
    title: "حلول مبتكرة",
    description: "نوظف أحدث التقنيات لتحقيق الأثر المطلوب",
  },
  {
    icon: Users,
    title: "فريق متخصص",
    description: "خبراء في التنمية والتدريب والتقنية",
  },
  {
    icon: Handshake,
    title: "شراكات قوية",
    description: "نتعاون مع أبرز المؤسسات المحلية والدولية",
  },
  {
    icon: CheckCircle2,
    title: "نتائج ملموسة",
    description: "سجل حافل بالإنجازات والمشاريع الناجحة",
  },
  {
    icon: Globe,
    title: "أثر واسع",
    description: "نصل لأكبر شريحة من المستفيدين",
  },
];

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-navy text-navy-foreground relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/10 text-white/90 text-sm font-medium mb-6">
              لماذا آفاق المستقبل؟
            </span>
            <h2 className="text-headline text-white mb-6">
              شريككم في بناء
              <span className="text-primary"> مستقبل أفضل</span>
            </h2>
            <p className="text-body-lg text-white/70 mb-8 leading-relaxed">
              نفخر بكوننا مؤسسة تنموية رائدة تجمع بين الخبرة العميقة والابتكار المستمر. 
              نعمل وفق منهجية متكاملة تضمن تحقيق الأثر الإيجابي المستدام في المجتمع.
            </p>

            {/* Stats Cards */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1">6</div>
                <div className="text-xs md:text-sm text-white/60">مراكز متخصصة</div>
              </div>
              <div className="text-center p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1">+100</div>
                <div className="text-xs md:text-sm text-white/60">مشروع تنموي</div>
              </div>
              <div className="text-center p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1">+1000</div>
                <div className="text-xs md:text-sm text-white/60">مستفيد</div>
              </div>
            </div>
          </motion.div>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 group"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
                  <reason.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {reason.title}
                </h3>
                <p className="text-sm text-white/60">
                  {reason.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}