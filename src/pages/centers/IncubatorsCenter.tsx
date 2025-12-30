import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { 
  Rocket, 
  Lightbulb, 
  TrendingUp, 
  Users, 
  DollarSign, 
  Building2,
  ArrowLeft,
  Target,
  Zap
} from "lucide-react";

const services = [
  {
    icon: Lightbulb,
    title: "احتضان الأفكار",
    description: "تحويل الأفكار المبتكرة إلى مشاريع قابلة للتنفيذ والنمو"
  },
  {
    icon: Users,
    title: "الإرشاد والتوجيه",
    description: "دعم رواد الأعمال من خلال خبراء ومستشارين متخصصين"
  },
  {
    icon: DollarSign,
    title: "التمويل والاستثمار",
    description: "ربط المشاريع الناشئة بفرص التمويل والمستثمرين"
  },
  {
    icon: Building2,
    title: "المساحات المشتركة",
    description: "توفير بيئة عمل محفزة ومجهزة بأحدث التقنيات"
  },
  {
    icon: TrendingUp,
    title: "برامج التسريع",
    description: "برامج مكثفة لتسريع نمو الشركات الناشئة"
  },
  {
    icon: Zap,
    title: "الربط بالسوق",
    description: "مساعدة المشاريع في الوصول للعملاء والشركاء المحتملين"
  }
];

const achievements = [
  { metric: "75+", label: "شركة ناشئة" },
  { metric: "150M+", label: "ريال تمويل" },
  { metric: "60%", label: "نسبة النجاح" },
  { metric: "500+", label: "رائد أعمال" }
];

export default function IncubatorsCenter() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 bg-gradient-to-br from-purple-500/5 via-white to-primary/5 overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 text-purple-600 text-sm font-medium mb-6">
              <Rocket className="w-4 h-4" />
              مركز الحاضنات
            </span>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              نحتضن الأفكار ونصنع المستقبل
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              نوفر بيئة متكاملة لاحتضان رواد الأعمال ودعمهم في رحلة تحويل أفكارهم إلى مشاريع ناجحة ومستدامة
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="h-12 px-8 bg-purple-600 hover:bg-purple-700">
                  قدّم على الحاضنة
                  <ArrowLeft className="w-5 h-5 mr-2" />
                </Button>
              </Link>
              <Link to="/services">
                <Button variant="outline" size="lg" className="h-12 px-8 border-2">
                  تعرف على برامجنا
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
                <div className="text-3xl md:text-4xl font-bold text-purple-600 mb-2">{item.metric}</div>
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
              خدمات مركز الحاضنات
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              نقدم منظومة متكاملة من الخدمات لدعم رواد الأعمال في جميع مراحل رحلتهم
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
                <div className="h-full p-6 rounded-2xl bg-white border border-border/60 shadow-sm hover:shadow-lg hover:border-purple-500/30 hover:-translate-y-1 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mb-4 group-hover:bg-purple-600 transition-colors duration-300">
                    <service.icon className="w-6 h-6 text-purple-600 group-hover:text-white transition-colors duration-300" />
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
      <section className="py-20 bg-purple-600">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
              هل لديك فكرة تستحق الاحتضان؟
            </h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto">
              انضم إلى برنامج الحاضنة وابدأ رحلتك نحو بناء مشروع ناجح
            </p>
            <Link to="/contact">
              <Button size="lg" className="h-12 px-8 bg-white text-purple-600 hover:bg-white/90">
                قدّم الآن
                <ArrowLeft className="w-5 h-5 mr-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
