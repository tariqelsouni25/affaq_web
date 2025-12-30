import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Target,
  Eye,
  Heart,
  Lightbulb,
  Users,
  Award,
  Handshake
} from "lucide-react";
import { Button } from "@/components/ui/button";

const values = [
  {
    icon: Lightbulb,
    title: "الابتكار",
    description: "نسعى دائماً لتقديم حلول مبتكرة تلبي احتياجات المجتمع المتغيرة",
  },
  {
    icon: Heart,
    title: "الإنسانية",
    description: "نضع الإنسان في صميم كل ما نقوم به ونعمل لخدمة المجتمع",
  },
  {
    icon: Users,
    title: "الشراكة",
    description: "نؤمن بقوة العمل الجماعي والتعاون مع جميع الأطراف المعنية",
  },
  {
    icon: Handshake,
    title: "النزاهة",
    description: "نلتزم بأعلى معايير الشفافية والأمانة في جميع تعاملاتنا",
  },
];

const milestones = [
  { year: "التأسيس", event: "تأسيس مؤسسة آفاق المستقبل للتنمية والتدريب" },
  { year: "المراكز", event: "إطلاق ستة مراكز متخصصة لتحقيق رؤيتنا" },
  { year: "الشراكات", event: "بناء شراكات استراتيجية مع مؤسسات رائدة" },
  { year: "التوسع", event: "توسيع نطاق البرامج والخدمات المقدمة" },
  { year: "الذكاء الاصطناعي", event: "إطلاق مركز الذكاء الاصطناعي" },
  { year: "المستقبل", event: "نحو مجتمع مستدام ومزدهر" },
];

const About = () => {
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
              من نحن
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              نبني
              <span className="text-gradient"> مجتمعاً مستداماً</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              مؤسسة آفاق المستقبل للتنمية والتدريب مؤسسة تنموية رائدة تسعى لبناء مجتمع مستدام من خلال التنمية الشاملة والتدريب المتخصص والمسؤولية الاجتماعية
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-gradient-card border border-border"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-primary-foreground" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">رؤيتنا</h2>
              <p className="text-muted-foreground leading-relaxed">
                أن نكون المؤسسة الرائدة في التنمية المستدامة وبناء القدرات البشرية، ونساهم في تحقيق رؤية المملكة 2030 من خلال تمكين الأفراد والمجتمعات.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-gradient-card border border-border"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-primary-foreground" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">رسالتنا</h2>
              <p className="text-muted-foreground leading-relaxed">
                تمكين المجتمع من خلال برامج تنموية وتدريبية متكاملة، ودعم المشاريع الريادية، وتعزيز المسؤولية الاجتماعية، وتوظيف أحدث التقنيات لخدمة التنمية المستدامة.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="py-24 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">منهجيتنا</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              نعمل وفق منهجية متكاملة تجمع بين التخطيط الاستراتيجي والتنفيذ الفعال
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-card border border-border text-center"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary">1</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">التحليل والتخطيط</h3>
              <p className="text-muted-foreground">
                دراسة احتياجات المجتمع وتحديد الأولويات ووضع الخطط الاستراتيجية
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 rounded-2xl bg-card border border-border text-center"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary">2</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">التنفيذ والمتابعة</h3>
              <p className="text-muted-foreground">
                تنفيذ البرامج والمشاريع وفق أعلى معايير الجودة مع المتابعة المستمرة
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-8 rounded-2xl bg-card border border-border text-center"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary">3</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">التقييم والتطوير</h3>
              <p className="text-muted-foreground">
                قياس الأثر وتحليل النتائج والتطوير المستمر لتحقيق أفضل النتائج
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">قيمنا</h2>
            <p className="text-muted-foreground">المبادئ التي توجه عملنا</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card p-6 text-center"
              >
                <div className="card-icon mx-auto mb-4">
                  <value.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">رحلتنا</h2>
            <p className="text-muted-foreground">محطات بارزة في مسيرتنا</p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <div className="relative">
              {/* Line */}
              <div className="absolute right-6 top-0 bottom-0 w-0.5 bg-border" />

              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative flex items-center gap-6 mb-8"
                >
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-xs z-10">
                    {milestone.year}
                  </div>
                  <div className="flex-1 p-4 rounded-xl bg-card border border-border">
                    <p className="text-foreground">{milestone.event}</p>
                  </div>
                </motion.div>
              ))}
            </div>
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
              كن جزءاً من رحلتنا
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              انضموا إلينا في بناء مستقبل أفضل لمجتمعنا
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact">
                <Button variant="hero" size="xl">
                  تواصل معنا
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/case-studies">
                <Button variant="glass" size="xl">
                  شاهد إنجازاتنا
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
