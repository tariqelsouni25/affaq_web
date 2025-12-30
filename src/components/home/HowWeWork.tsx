import { motion } from "framer-motion";
import { Search, Palette, Code, Rocket, Settings } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "اكتشاف",
    description: "نحلل احتياجاتكم ونفهم تحدياتكم بعمق",
    number: "01",
  },
  {
    icon: Palette,
    title: "تصميم",
    description: "نصمم الحلول المناسبة لتحقيق أهدافكم",
    number: "02",
  },
  {
    icon: Code,
    title: "بناء",
    description: "ننفذ البرامج والمشاريع بأعلى المعايير",
    number: "03",
  },
  {
    icon: Rocket,
    title: "إطلاق",
    description: "نطلق المبادرات ونتابع التنفيذ",
    number: "04",
  },
  {
    icon: Settings,
    title: "تحسين",
    description: "نقيس الأثر ونطور باستمرار",
    number: "05",
  },
];

export function HowWeWork() {
  return (
    <section className="section-padding bg-gradient-subtle relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="badge-primary mb-4">منهجيتنا</span>
          <h2 className="text-headline text-foreground mb-4">
            كيف نعمل معكم
          </h2>
          <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
            نتبع منهجية واضحة ومُجربة لضمان تحقيق نتائج ملموسة ومستدامة
          </p>
        </motion.div>

        {/* Steps Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Connection Line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative z-10 flex flex-col items-center text-center"
              >
                {/* Icon Circle */}
                <div className="w-16 h-16 rounded-2xl bg-card border-2 border-primary/20 shadow-card flex items-center justify-center mb-4 group-hover:border-primary transition-colors">
                  <step.icon className="w-7 h-7 text-primary" />
                </div>

                {/* Step Number */}
                <span className="text-xs font-bold text-primary mb-2">{step.number}</span>

                {/* Title */}
                <h3 className="text-title text-foreground mb-2">{step.title}</h3>

                {/* Description */}
                <p className="text-caption text-muted-foreground">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}