import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { 
  Heart, 
  Users, 
  Globe, 
  Leaf, 
  HandHeart, 
  Building2,
  ArrowLeft,
  Target,
  Award
} from "lucide-react";

const services = [
  {
    icon: Target,
    title: "استراتيجيات المسؤولية الاجتماعية",
    description: "تصميم وتطوير استراتيجيات شاملة للمسؤولية الاجتماعية"
  },
  {
    icon: Users,
    title: "برامج المشاركة المجتمعية",
    description: "تصميم وتنفيذ مبادرات للتفاعل الإيجابي مع المجتمع"
  },
  {
    icon: Leaf,
    title: "الاستدامة البيئية",
    description: "حلول ومبادرات للحفاظ على البيئة وتحقيق الاستدامة"
  },
  {
    icon: Award,
    title: "تقارير الاستدامة",
    description: "إعداد تقارير احترافية وفق المعايير الدولية"
  },
  {
    icon: HandHeart,
    title: "برامج التطوع المؤسسي",
    description: "تصميم وإدارة برامج التطوع للموظفين والشركاء"
  },
  {
    icon: Building2,
    title: "الشراكات المجتمعية",
    description: "بناء شراكات استراتيجية مع المنظمات غير الربحية"
  }
];

const achievements = [
  { metric: "100+", label: "مبادرة مجتمعية" },
  { metric: "50K+", label: "مستفيد" },
  { metric: "30+", label: "شريك استراتيجي" },
  { metric: "15M", label: "ريال أثر اجتماعي" }
];

export default function SocialResponsibilityCenter() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 bg-gradient-to-br from-rose-500/5 via-white to-primary/5 overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 bg-rose-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/10 text-rose-600 text-sm font-medium mb-6">
              <Heart className="w-4 h-4" />
              مركز المسؤولية الاجتماعية
            </span>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              نصنع أثراً إيجابياً يدوم
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              نساعد المنظمات على تحقيق التوازن بين أهدافها التجارية ومسؤوليتها تجاه المجتمع والبيئة
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="h-12 px-8 bg-rose-600 hover:bg-rose-700">
                  ابدأ رحلة التأثير
                  <ArrowLeft className="w-5 h-5 mr-2" />
                </Button>
              </Link>
              <Link to="/services">
                <Button variant="outline" size="lg" className="h-12 px-8 border-2">
                  اكتشف خدماتنا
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
                <div className="text-3xl md:text-4xl font-bold text-rose-600 mb-2">{item.metric}</div>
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
              خدماتنا في المسؤولية الاجتماعية
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              نقدم حلولاً متكاملة لمساعدة المنظمات على تحقيق أثر اجتماعي مستدام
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
                <div className="h-full p-6 rounded-2xl bg-white border border-border/60 shadow-sm hover:shadow-lg hover:border-rose-500/30 hover:-translate-y-1 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-rose-500/10 flex items-center justify-center mb-4 group-hover:bg-rose-600 transition-colors duration-300">
                    <service.icon className="w-6 h-6 text-rose-600 group-hover:text-white transition-colors duration-300" />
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
      <section className="py-20 bg-rose-600">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
              كن شريكاً في صناعة الأثر
            </h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto">
              دعنا نساعدك في تصميم استراتيجية مسؤولية اجتماعية تحقق أهدافك وتخدم مجتمعك
            </p>
            <Link to="/contact">
              <Button size="lg" className="h-12 px-8 bg-white text-rose-600 hover:bg-white/90">
                تواصل معنا
                <ArrowLeft className="w-5 h-5 mr-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
