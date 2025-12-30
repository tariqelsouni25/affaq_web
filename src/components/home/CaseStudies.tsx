import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, Building2, GraduationCap, Heart, Landmark, TrendingUp, Users, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const caseStudies = [
  {
    id: 1,
    clientType: "شركة",
    clientIcon: Building2,
    title: "تحول رقمي لشركة صناعية كبرى",
    challenge: "واجهت الشركة تحديات في أتمتة العمليات وتدريب الموظفين على التقنيات الحديثة",
    solution: "تصميم وتنفيذ برنامج تدريبي شامل مع تطوير حلول ذكاء اصطناعي مخصصة",
    results: [
      { metric: "40%", label: "زيادة في الإنتاجية" },
      { metric: "200+", label: "موظف مدرب" },
      { metric: "6", label: "أشهر للتنفيذ" },
    ],
    gradient: "from-blue-500 to-blue-600",
    bgGradient: "from-blue-50 to-blue-100/50",
  },
  {
    id: 2,
    clientType: "جهة غير ربحية",
    clientIcon: Heart,
    title: "برنامج تمكين اقتصادي للأسر المنتجة",
    challenge: "احتياج 500 أسرة للتدريب والدعم لتأسيس مشاريع منزلية مستدامة",
    solution: "إطلاق برنامج متكامل يشمل التدريب المهني والإرشاد والتمويل الأصغر",
    results: [
      { metric: "500", label: "أسرة مستفيدة" },
      { metric: "85%", label: "نسبة نجاح المشاريع" },
      { metric: "2M", label: "ريال عائد سنوي" },
    ],
    gradient: "from-rose-500 to-rose-600",
    bgGradient: "from-rose-50 to-rose-100/50",
  },
  {
    id: 3,
    clientType: "حكومة",
    clientIcon: Landmark,
    title: "منصة رقمية للخدمات الحكومية",
    challenge: "تحسين تجربة المواطنين في الوصول للخدمات الحكومية وتقليل وقت الانتظار",
    solution: "تطوير منصة ذكية متكاملة مع تدريب الكوادر على استخدام التقنيات الحديثة",
    results: [
      { metric: "70%", label: "تقليل وقت الانتظار" },
      { metric: "50K", label: "مستفيد شهرياً" },
      { metric: "98%", label: "رضا المستخدمين" },
    ],
    gradient: "from-emerald-500 to-emerald-600",
    bgGradient: "from-emerald-50 to-emerald-100/50",
  },
  {
    id: 4,
    clientType: "تعليم",
    clientIcon: GraduationCap,
    title: "تطوير مناهج ريادة الأعمال الجامعية",
    challenge: "فجوة بين المخرجات التعليمية ومتطلبات سوق العمل في ريادة الأعمال",
    solution: "تصميم مناهج عملية مع حاضنة أعمال جامعية ومسابقات ريادية",
    results: [
      { metric: "15", label: "شركة ناشئة تأسست" },
      { metric: "300", label: "طالب متدرب" },
      { metric: "5", label: "جامعات شريكة" },
    ],
    gradient: "from-purple-500 to-purple-600",
    bgGradient: "from-purple-50 to-purple-100/50",
  },
  {
    id: 5,
    clientType: "شركة",
    clientIcon: Building2,
    title: "أتمتة خدمة العملاء بالذكاء الاصطناعي",
    challenge: "حجم كبير من استفسارات العملاء يؤثر على جودة الخدمة ووقت الاستجابة",
    solution: "تطوير مساعد ذكي للرد على الاستفسارات مع تكامل سلس مع الأنظمة القائمة",
    results: [
      { metric: "80%", label: "استفسارات آلية" },
      { metric: "24/7", label: "خدمة متواصلة" },
      { metric: "60%", label: "توفير في التكاليف" },
    ],
    gradient: "from-orange-500 to-orange-600",
    bgGradient: "from-orange-50 to-orange-100/50",
  },
  {
    id: 6,
    clientType: "جهة غير ربحية",
    clientIcon: Heart,
    title: "منصة تطوع ذكية للمبادرات المجتمعية",
    challenge: "صعوبة في تنسيق جهود المتطوعين وقياس أثر المبادرات المجتمعية",
    solution: "تطوير منصة رقمية لإدارة التطوع مع لوحات تحليلية لقياس الأثر",
    results: [
      { metric: "10K", label: "متطوع مسجل" },
      { metric: "150", label: "مبادرة منفذة" },
      { metric: "1M", label: "ساعة تطوعية" },
    ],
    gradient: "from-cyan-500 to-cyan-600",
    bgGradient: "from-cyan-50 to-cyan-100/50",
  },
];

export function CaseStudies() {
  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            قصص النجاح
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-5">
            مشاريع حققت أثراً ملموساً
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            نفخر بشراكاتنا مع مختلف القطاعات لتحقيق نتائج استثنائية
          </p>
        </motion.div>

        {/* Case Studies Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group"
            >
              <div className="h-full rounded-2xl bg-white border border-border/60 shadow-sm hover:shadow-xl hover:border-primary/20 hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                {/* Header with gradient */}
                <div className={`bg-gradient-to-l ${study.bgGradient} p-6 border-b border-border/30`}>
                  {/* Client Type Badge */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${study.gradient} flex items-center justify-center`}>
                      <study.clientIcon className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm font-medium text-muted-foreground">{study.clientType}</span>
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-lg font-bold text-foreground leading-snug group-hover:text-primary transition-colors duration-300">
                    {study.title}
                  </h3>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Challenge */}
                  <div className="mb-4">
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">التحدي</h4>
                    <p className="text-sm text-foreground/80 leading-relaxed">
                      {study.challenge}
                    </p>
                  </div>

                  {/* Solution */}
                  <div className="mb-6">
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">الحل</h4>
                    <p className="text-sm text-foreground/80 leading-relaxed">
                      {study.solution}
                    </p>
                  </div>

                  {/* Results */}
                  <div className="pt-4 border-t border-border/50">
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">النتائج</h4>
                    <div className="grid grid-cols-3 gap-3">
                      {study.results.map((result, idx) => (
                        <div key={idx} className="text-center">
                          <div className={`text-lg font-bold bg-gradient-to-br ${study.gradient} bg-clip-text text-transparent`}>
                            {result.metric}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {result.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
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
          <Link to="/case-studies">
            <Button variant="outline" size="lg" className="h-12 px-8 border-2 font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-300">
              عرض جميع المشاريع
              <ArrowLeft className="w-5 h-5 mr-2" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
