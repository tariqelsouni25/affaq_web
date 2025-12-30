import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { 
  ArrowLeft,
  TrendingUp,
  Clock,
  Users,
  Building2,
  GraduationCap,
  Landmark
} from "lucide-react";
import { Button } from "@/components/ui/button";

const caseStudies = [
  {
    id: 1,
    title: "تحويل خدمة العملاء في قطاع الاتصالات",
    client: "شركة اتصالات رائدة",
    industry: "الاتصالات",
    icon: Building2,
    image: "https://images.unsplash.com/photo-1560472355-536de3962603?w=800&h=600&fit=crop",
    challenge: "كانت الشركة تواجه ضغطاً كبيراً على مركز الاتصال مع وقت انتظار طويل للعملاء",
    solution: "طورنا وكيل محادثة ذكي يتعامل مع 70% من الاستفسارات تلقائياً",
    results: [
      { metric: "40%", label: "تقليل وقت الانتظار" },
      { metric: "60%", label: "توفير في التكاليف" },
      { metric: "95%", label: "رضا العملاء" },
    ],
    gradient: "from-primary to-blue-500",
  },
  {
    id: 2,
    title: "أتمتة العمليات الإدارية في قطاع التعليم",
    client: "جامعة حكومية كبرى",
    industry: "التعليم",
    icon: GraduationCap,
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop",
    challenge: "عمليات التسجيل اليدوية كانت تستهلك وقتاً وجهداً كبيراً",
    solution: "أتمتنا كامل عملية التسجيل والقبول باستخدام الذكاء الاصطناعي",
    results: [
      { metric: "80%", label: "تقليل وقت المعالجة" },
      { metric: "10000+", label: "طلب معالج يومياً" },
      { metric: "99%", label: "دقة البيانات" },
    ],
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    id: 3,
    title: "منصة خدمات المواطنين الذكية",
    client: "جهة حكومية",
    industry: "القطاع الحكومي",
    icon: Landmark,
    image: "https://images.unsplash.com/photo-1577495508048-b635879837f1?w=800&h=600&fit=crop",
    challenge: "المواطنون يعانون من تعقيد الإجراءات وطول فترات الانتظار",
    solution: "بوابة إلكترونية موحدة مع مساعد افتراضي ذكي يعمل 24/7",
    results: [
      { metric: "50%", label: "تقليل الزيارات الشخصية" },
      { metric: "3 دقائق", label: "متوسط إنجاز المعاملة" },
      { metric: "1M+", label: "مستخدم نشط" },
    ],
    gradient: "from-purple-500 to-pink-500",
  },
];

const CaseStudies = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 bg-gradient-glow opacity-50" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              دراسات الحالة
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              قصص نجاح
              <span className="text-gradient"> حقيقية</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              اكتشفوا كيف ساعدنا عملاءنا على تحقيق نتائج استثنائية من خلال حلولنا المبتكرة
            </p>
          </motion.div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "" : ""
                }`}
              >
                {/* Image */}
                <div className={`relative ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="aspect-video rounded-2xl overflow-hidden">
                    <img
                      src={study.image}
                      alt={study.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className={`absolute -z-10 inset-4 blur-2xl opacity-30 bg-gradient-to-br ${study.gradient}`} />
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${study.gradient} flex items-center justify-center`}>
                      <study.icon className="w-5 h-5 text-foreground" />
                    </div>
                    <span className="text-sm text-muted-foreground">{study.industry}</span>
                  </div>

                  <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                    {study.title}
                  </h2>

                  <p className="text-muted-foreground mb-4">
                    <strong className="text-foreground">العميل:</strong> {study.client}
                  </p>

                  <div className="space-y-4 mb-8">
                    <div className="p-4 rounded-xl bg-card border border-border">
                      <h4 className="text-sm font-semibold text-primary mb-2">التحدي</h4>
                      <p className="text-muted-foreground text-sm">{study.challenge}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-card border border-border">
                      <h4 className="text-sm font-semibold text-primary mb-2">الحل</h4>
                      <p className="text-muted-foreground text-sm">{study.solution}</p>
                    </div>
                  </div>

                  {/* Results */}
                  <div className="grid grid-cols-3 gap-4">
                    {study.results.map((result) => (
                      <div key={result.label} className="text-center p-4 rounded-xl bg-secondary">
                        <div className="text-2xl font-bold text-gradient mb-1">{result.metric}</div>
                        <div className="text-xs text-muted-foreground">{result.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              أرقام تتحدث
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: TrendingUp, value: "+150", label: "مشروع منجز" },
              { icon: Users, value: "+50", label: "عميل سعيد" },
              { icon: Clock, value: "5M+", label: "ساعة موفرة" },
              { icon: Building2, value: "+20", label: "قطاع مختلف" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 rounded-2xl bg-card border border-border"
              >
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-4" />
                <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-glow opacity-30" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              كن قصة النجاح القادمة
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              تواصلوا معنا لنناقش كيف يمكننا مساعدتكم في تحقيق نتائج مماثلة
            </p>
            <Link to="/contact">
              <Button variant="hero" size="xl">
                ابدأ مشروعك
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default CaseStudies;
