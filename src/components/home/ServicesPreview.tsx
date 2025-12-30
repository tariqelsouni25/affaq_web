import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  TrendingUp, 
  GraduationCap, 
  Heart, 
  Rocket,
  Brain,
  MessageCircle,
  ArrowLeft
} from "lucide-react";
import { Button } from "@/components/ui/button";

const centers = [
  {
    icon: TrendingUp,
    title: "مركز التنمية",
    description: "برامج تنموية شاملة لتمكين الأفراد اقتصادياً وتحقيق نمو مستدام للمجتمعات المحلية",
    href: "/services#development",
    gradient: "from-blue-500 to-blue-600",
    bgLight: "bg-blue-50",
  },
  {
    icon: GraduationCap,
    title: "مركز التدريب",
    description: "برامج تدريبية معتمدة دولياً لبناء كفاءات مهنية عالية الجودة ومطلوبة في السوق",
    href: "/services#training",
    gradient: "from-emerald-500 to-emerald-600",
    bgLight: "bg-emerald-50",
  },
  {
    icon: Heart,
    title: "مركز المسؤولية الاجتماعية",
    description: "مبادرات مجتمعية مؤثرة تعزز التكافل الاجتماعي وتحقق أثراً إيجابياً ملموساً",
    href: "/services#social",
    gradient: "from-rose-500 to-rose-600",
    bgLight: "bg-rose-50",
  },
  {
    icon: Rocket,
    title: "مركز الحاضنات",
    description: "احتضان شامل للمشاريع الريادية من الفكرة إلى التأسيس مع دعم تمويلي وإرشادي",
    href: "/services#incubators",
    gradient: "from-orange-500 to-orange-600",
    bgLight: "bg-orange-50",
  },
  {
    icon: Brain,
    title: "مركز الذكاء الاصطناعي",
    description: "توظيف أحدث تقنيات الذكاء الاصطناعي لتسريع التنمية وتحسين جودة الخدمات",
    href: "/services#ai",
    gradient: "from-purple-500 to-purple-600",
    bgLight: "bg-purple-50",
  },
  {
    icon: MessageCircle,
    title: "مركز التواصل",
    description: "استراتيجيات تواصل فعّالة لبناء علاقات مستدامة مع الشركاء والمستفيدين",
    href: "/services#communication",
    gradient: "from-cyan-500 to-cyan-600",
    bgLight: "bg-cyan-50",
  },
];

export function ServicesPreview() {
  return (
    <section className="py-20 md:py-28 bg-slate-50/50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--foreground)) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            مراكزنا المتخصصة
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-5">
            ستة مراكز متكاملة لخدمة المجتمع
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            نعمل من خلال مراكز متخصصة تغطي جميع جوانب التنمية المستدامة
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {centers.map((center, index) => (
            <motion.div
              key={center.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
            >
              <Link to={center.href} className="block h-full group">
                <div className="h-full p-6 md:p-8 rounded-2xl bg-white border border-border/60 shadow-sm hover:shadow-xl hover:border-primary/20 hover:-translate-y-1 transition-all duration-300">
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${center.gradient} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <center.icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                    {center.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {center.description}
                  </p>

                  {/* Learn More Link */}
                  <div className="flex items-center gap-2 text-primary font-semibold text-sm group/link">
                    <span className="group-hover/link:underline">اعرف المزيد</span>
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link to="/services">
            <Button variant="outline" size="lg" className="h-12 px-8 border-2 font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-300">
              استكشف جميع المراكز
              <ArrowLeft className="w-5 h-5 mr-2" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
