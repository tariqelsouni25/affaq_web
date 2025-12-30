import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import {
  TrendingUp,
  GraduationCap,
  Heart,
  Rocket,
  Brain,
  MessageCircle,
  ArrowLeft,
  CheckCircle2,
  Users,
  Target,
  Lightbulb,
  Globe,
  Award,
  Briefcase
} from "lucide-react";
import { Button } from "@/components/ui/button";

const centers = [
  {
    id: "development",
    icon: TrendingUp,
    title: "مركز التنمية",
    subtitle: "بناء مجتمعات مستدامة",
    description: "نعمل على تطوير المجتمعات وتمكين الأفراد من خلال برامج تنموية شاملة تستهدف تحسين جودة الحياة وتعزيز الاستدامة",
    features: [
      { icon: Users, title: "التمكين الاقتصادي", desc: "برامج لدعم الأسر المنتجة والمشاريع الصغيرة" },
      { icon: Target, title: "التنمية المحلية", desc: "مشاريع تنموية في المناطق الأقل حظاً" },
      { icon: Lightbulb, title: "الابتكار الاجتماعي", desc: "حلول مبتكرة لتحديات المجتمع" },
      { icon: Globe, title: "التنمية المستدامة", desc: "برامج تحقق أهداف التنمية المستدامة" },
    ],
    benefits: [
      "تحسين المستوى المعيشي",
      "خلق فرص عمل",
      "تعزيز التكافل الاجتماعي",
      "بناء مجتمعات متماسكة",
    ],
    gradient: "from-primary to-blue-500",
  },
  {
    id: "training",
    icon: GraduationCap,
    title: "مركز التدريب",
    subtitle: "بناء الكفاءات البشرية",
    description: "نقدم برامج تدريبية احترافية ومعتمدة لبناء الكفاءات وتطوير المهارات في مختلف المجالات",
    features: [
      { icon: Award, title: "التدريب المهني", desc: "برامج تأهيلية للسوق العمل" },
      { icon: Users, title: "تطوير القيادات", desc: "بناء قادة المستقبل" },
      { icon: Briefcase, title: "التدريب المؤسسي", desc: "برامج مخصصة للمنظمات" },
      { icon: GraduationCap, title: "الشهادات المعتمدة", desc: "شهادات معترف بها محلياً ودولياً" },
    ],
    benefits: [
      "رفع الكفاءة المهنية",
      "شهادات معتمدة",
      "مدربون محترفون",
      "منهجيات حديثة",
    ],
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    id: "social",
    icon: Heart,
    title: "مركز المسؤولية الاجتماعية",
    subtitle: "أثر إيجابي مستدام",
    description: "نعمل على تعزيز ثقافة المسؤولية الاجتماعية وتنفيذ مبادرات تحقق الأثر الإيجابي في المجتمع",
    features: [
      { icon: Heart, title: "المبادرات الخيرية", desc: "برامج إنسانية لدعم المحتاجين" },
      { icon: Users, title: "التطوع", desc: "إدارة وتنظيم برامج التطوع" },
      { icon: Lightbulb, title: "الشراكات المجتمعية", desc: "بناء شراكات مع القطاع الخاص" },
      { icon: Globe, title: "الاستدامة", desc: "مبادرات بيئية واجتماعية" },
    ],
    benefits: [
      "تعزيز التكافل",
      "بناء الشراكات",
      "الأثر المستدام",
      "المشاركة المجتمعية",
    ],
    gradient: "from-rose-500 to-pink-500",
  },
  {
    id: "incubators",
    icon: Rocket,
    title: "مركز الحاضنات",
    subtitle: "دعم الريادة والابتكار",
    description: "نحتضن المشاريع الريادية والأفكار المبتكرة ونقدم الدعم اللازم لتحويلها إلى مشاريع ناجحة",
    features: [
      { icon: Rocket, title: "احتضان الشركات", desc: "دعم الشركات الناشئة من الفكرة للتنفيذ" },
      { icon: Users, title: "الإرشاد والتوجيه", desc: "مرشدون خبراء لدعم رواد الأعمال" },
      { icon: Briefcase, title: "التمويل", desc: "ربط المشاريع بمصادر التمويل" },
      { icon: Globe, title: "الشبكات", desc: "بناء علاقات مع المستثمرين والشركاء" },
    ],
    benefits: [
      "دعم فني ومالي",
      "إرشاد متخصص",
      "بيئة عمل محفزة",
      "فرص تمويلية",
    ],
    gradient: "from-orange-500 to-amber-500",
  },
  {
    id: "ai",
    icon: Brain,
    title: "مركز الذكاء الاصطناعي",
    subtitle: "تقنيات المستقبل للتنمية",
    description: "نوظف أحدث تقنيات الذكاء الاصطناعي لخدمة التنمية المجتمعية وتحسين جودة الخدمات",
    features: [
      { icon: Brain, title: "الحلول الذكية", desc: "تطوير حلول ذكاء اصطناعي للمجتمع" },
      { icon: Target, title: "تحليل البيانات", desc: "استخراج الرؤى من البيانات" },
      { icon: Lightbulb, title: "الأتمتة", desc: "أتمتة العمليات لزيادة الكفاءة" },
      { icon: Users, title: "التدريب التقني", desc: "بناء القدرات في مجال الذكاء الاصطناعي" },
    ],
    benefits: [
      "حلول مبتكرة",
      "كفاءة أعلى",
      "قرارات أفضل",
      "مواكبة التطور",
    ],
    gradient: "from-purple-500 to-indigo-500",
  },
  {
    id: "communication",
    icon: MessageCircle,
    title: "مركز التواصل",
    subtitle: "بناء الجسور مع المجتمع",
    description: "نبني جسور التواصل الفعال مع المجتمع والشركاء والمستفيدين لتحقيق التكامل والتعاون",
    features: [
      { icon: MessageCircle, title: "العلاقات العامة", desc: "بناء علاقات إيجابية مع الجمهور" },
      { icon: Globe, title: "الإعلام الرقمي", desc: "إدارة التواجد الرقمي" },
      { icon: Users, title: "التواصل المؤسسي", desc: "تنسيق التواصل الداخلي والخارجي" },
      { icon: Heart, title: "خدمة المستفيدين", desc: "قنوات تواصل فعالة" },
    ],
    benefits: [
      "تواصل فعال",
      "سمعة إيجابية",
      "تفاعل مجتمعي",
      "شفافية عالية",
    ],
    gradient: "from-cyan-500 to-sky-500",
  },
];

const Services = () => {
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
              مراكزنا
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              ستة مراكز متخصصة
              <span className="text-gradient"> لخدمة المجتمع</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              نعمل من خلال ستة مراكز متكاملة لتحقيق رؤيتنا في بناء مجتمع مستدام ومزدهر
            </p>
          </motion.div>
        </div>
      </section>

      {/* Centers Details */}
      {centers.map((center, index) => (
        <section
          key={center.id}
          id={center.id}
          className={`py-24 ${index % 2 === 0 ? "bg-gradient-hero" : ""}`}
        >
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Content */}
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? 20 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={index % 2 === 0 ? "lg:order-1" : "lg:order-2"}
              >
                <div className={`inline-flex items-center gap-3 px-4 py-2 rounded-full bg-gradient-to-r ${center.gradient} bg-opacity-10 mb-6`}>
                  <center.icon className="w-5 h-5 text-foreground" />
                  <span className="text-sm font-medium text-foreground">{center.subtitle}</span>
                </div>

                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  {center.title}
                </h2>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  {center.description}
                </p>

                {/* Benefits */}
                <div className="space-y-3 mb-8">
                  {center.benefits.map((benefit) => (
                    <div key={benefit} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>

                <Link to="/contact">
                  <Button variant="hero" size="lg">
                    تواصل معنا
                    <ArrowLeft className="w-5 h-5" />
                  </Button>
                </Link>
              </motion.div>

              {/* Features Grid */}
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`grid sm:grid-cols-2 gap-6 ${index % 2 === 0 ? "lg:order-2" : "lg:order-1"}`}
              >
                {center.features.map((feature) => (
                  <div
                    key={feature.title}
                    className="card p-6"
                  >
                    <div className="card-icon mb-4">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.desc}
                    </p>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA Section */}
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
              مستعدون للتعاون؟
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              تواصلوا معنا لمناقشة كيف يمكننا خدمة مجتمعكم
            </p>
            <Link to="/contact">
              <Button variant="hero" size="xl">
                تواصل معنا الآن
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
