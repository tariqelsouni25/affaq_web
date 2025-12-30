import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { 
  TrendingUp, 
  Target, 
  BarChart3, 
  Users, 
  FileText, 
  CheckCircle,
  ArrowLeft,
  Lightbulb,
  Building2
} from "lucide-react";

const services = [
  {
    icon: Target,
    title: "التخطيط الاستراتيجي",
    description: "وضع خطط استراتيجية شاملة تتوافق مع رؤية المنظمة وأهدافها"
  },
  {
    icon: BarChart3,
    title: "قياس الأداء",
    description: "تطوير مؤشرات أداء رئيسية وأنظمة متابعة فعالة"
  },
  {
    icon: Users,
    title: "التطوير المؤسسي",
    description: "إعادة هيكلة المنظمات وتحسين العمليات الداخلية"
  },
  {
    icon: FileText,
    title: "دراسات الجدوى",
    description: "إعداد دراسات جدوى اقتصادية ومالية شاملة"
  },
  {
    icon: Lightbulb,
    title: "الابتكار المؤسسي",
    description: "تصميم برامج لتعزيز ثقافة الابتكار داخل المنظمات"
  },
  {
    icon: Building2,
    title: "حوكمة المنظمات",
    description: "تطبيق أفضل ممارسات الحوكمة والشفافية المؤسسية"
  }
];

const achievements = [
  { metric: "150+", label: "مشروع تطويري" },
  { metric: "85%", label: "نسبة رضا العملاء" },
  { metric: "50+", label: "منظمة شريكة" },
  { metric: "10", label: "سنوات خبرة" }
];

export default function DevelopmentCenter() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 bg-gradient-to-br from-[#169288]/5 via-white to-primary/5 overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 bg-[#169288]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#169288]/10 text-[#169288] text-sm font-medium mb-6">
              <TrendingUp className="w-4 h-4" />
              مركز التنمية
            </span>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              نبني معكم مستقبلاً أكثر استدامة
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              نقدم خدمات استشارية متكاملة في التخطيط الاستراتيجي والتطوير المؤسسي لمساعدة المنظمات على تحقيق أهدافها بكفاءة عالية
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="h-12 px-8 bg-[#169288] hover:bg-[#169288]/90">
                  احجز استشارة مجانية
                  <ArrowLeft className="w-5 h-5 mr-2" />
                </Button>
              </Link>
              <Link to="/services">
                <Button variant="outline" size="lg" className="h-12 px-8 border-2">
                  استكشف خدماتنا
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-y border-border/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-[#169288] mb-2">{item.metric}</div>
                <div className="text-sm text-muted-foreground">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
              خدماتنا في مركز التنمية
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              نقدم مجموعة متكاملة من الخدمات التي تساعد المنظمات على النمو والتطور
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="h-full p-6 rounded-2xl bg-white border border-border/60 shadow-sm hover:shadow-lg hover:border-[#169288]/30 hover:-translate-y-1 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-[#169288]/10 flex items-center justify-center mb-4 group-hover:bg-[#169288] transition-colors duration-300">
                    <service.icon className="w-6 h-6 text-[#169288] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{service.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#169288]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
              هل أنت مستعد لبدء رحلة التطوير؟
            </h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto">
              تواصل معنا اليوم للحصول على استشارة مجانية ومعرفة كيف يمكننا مساعدتك
            </p>
            <Link to="/contact">
              <Button size="lg" className="h-12 px-8 bg-white text-[#169288] hover:bg-white/90">
                تواصل معنا الآن
                <ArrowLeft className="w-5 h-5 mr-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
