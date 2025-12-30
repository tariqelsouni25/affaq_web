import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import {
  Building2,
  Heart,
  GraduationCap,
  Landmark,
  ArrowLeft,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";

const solutions = [
  {
    id: "enterprise",
    icon: Building2,
    title: "للشركات والقطاع الخاص",
    subtitle: "حلول مؤسسية",
    description: "نقدم برامج وخدمات متخصصة للشركات تساهم في تحقيق مسؤوليتها الاجتماعية وتطوير كوادرها",
    features: [
      "برامج المسؤولية الاجتماعية للشركات",
      "تدريب وتأهيل الموظفين",
      "شراكات التوظيف والتمكين",
      "برامج التطوع المؤسسي",
      "استشارات الاستدامة",
    ],
    benefits: ["تعزيز السمعة المؤسسية", "تحقيق الأثر الاجتماعي", "تطوير الكوادر البشرية"],
    gradient: "from-primary to-blue-500",
  },
  {
    id: "ngo",
    icon: Heart,
    title: "للمنظمات غير الربحية",
    subtitle: "شراكات مجتمعية",
    description: "نتعاون مع المنظمات غير الربحية لتعظيم الأثر المجتمعي وتحقيق الأهداف المشتركة",
    features: [
      "شراكات استراتيجية",
      "تبادل الخبرات والموارد",
      "تنفيذ مشاريع مشتركة",
      "بناء القدرات المؤسسية",
      "التنسيق والتكامل",
    ],
    benefits: ["تعظيم الأثر", "تبادل الخبرات", "توسيع نطاق العمل"],
    gradient: "from-rose-500 to-pink-500",
  },
  {
    id: "education",
    icon: GraduationCap,
    title: "للقطاع التعليمي",
    subtitle: "شراكات تعليمية",
    description: "نتعاون مع المؤسسات التعليمية لتقديم برامج تأهيلية وتطويرية للطلاب والكوادر التعليمية",
    features: [
      "برامج تأهيل الخريجين",
      "التدريب التعاوني",
      "ورش عمل متخصصة",
      "برامج الإرشاد المهني",
      "دعم البحث والابتكار",
    ],
    benefits: ["تأهيل الخريجين", "ربط التعليم بسوق العمل", "تطوير المهارات"],
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    id: "government",
    icon: Landmark,
    title: "للجهات الحكومية",
    subtitle: "شراكات حكومية",
    description: "نعمل مع الجهات الحكومية لتنفيذ المبادرات التنموية وتحقيق أهداف رؤية 2030",
    features: [
      "تنفيذ المبادرات الحكومية",
      "برامج التمكين والتوظيف",
      "مشاريع التنمية المحلية",
      "بناء القدرات",
      "الدراسات والاستشارات",
    ],
    benefits: ["تحقيق أهداف الرؤية", "التنمية المستدامة", "تمكين المجتمع"],
    gradient: "from-purple-500 to-indigo-500",
  },
];

const Solutions = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 bg-gradient-glow opacity-50" />
        <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.05)]" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              الشراكات والحلول
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              حلول مخصصة
              <span className="text-gradient"> لكل قطاع</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              نقدم حلولاً وشراكات مصممة لتناسب احتياجات كل قطاع وتحقق الأثر المطلوب
            </p>
          </motion.div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <motion.div
                key={solution.id}
                id={solution.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card p-8"
              >
                {/* Header */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="card-icon flex-shrink-0">
                    <solution.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">
                      {solution.subtitle}
                    </span>
                    <h3 className="text-2xl font-bold text-foreground">
                      {solution.title}
                    </h3>
                  </div>
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {solution.description}
                </p>

                {/* Features */}
                <div className="space-y-3 mb-6">
                  {solution.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-foreground text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Benefits */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {solution.benefits.map((benefit) => (
                    <span
                      key={benefit}
                      className="px-3 py-1 rounded-full bg-secondary text-xs text-foreground"
                    >
                      {benefit}
                    </span>
                  ))}
                </div>

                <div className="relative">
                  <Link to="/contact">
                    <Button variant="outline" className="w-full group">
                      تواصل معنا
                      <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-glow opacity-30" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              لديكم فكرة للتعاون؟
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              نرحب بجميع أشكال الشراكة والتعاون لتحقيق الأثر الإيجابي في المجتمع
            </p>
            <Link to="/contact">
              <Button variant="hero" size="xl">
                ناقشوا معنا فرص الشراكة
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Solutions;
