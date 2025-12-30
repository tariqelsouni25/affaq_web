import { motion } from "framer-motion";
import { Building2, Heart, GraduationCap, Landmark } from "lucide-react";

const industries = [
  {
    icon: Building2,
    title: "الشركات",
    description: "حلول تطوير وتدريب للقطاع الخاص",
    color: "bg-blue-500/10 text-blue-600",
  },
  {
    icon: Heart,
    title: "المنظمات غير الربحية",
    description: "برامج تنموية ومبادرات مجتمعية",
    color: "bg-rose-500/10 text-rose-600",
  },
  {
    icon: GraduationCap,
    title: "قطاع التعليم",
    description: "تدريب وتأهيل الكوادر التعليمية",
    color: "bg-amber-500/10 text-amber-600",
  },
  {
    icon: Landmark,
    title: "القطاع الحكومي",
    description: "شراكات استراتيجية للتنمية الوطنية",
    color: "bg-emerald-500/10 text-emerald-600",
  },
];

export function Industries() {
  return (
    <section className="section-padding-sm bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="badge-primary mb-4">القطاعات التي نخدمها</span>
          <h2 className="text-headline text-foreground mb-4">
            نخدم جميع القطاعات
          </h2>
          <p className="text-body text-muted-foreground max-w-xl mx-auto">
            حلول مخصصة تلبي احتياجات كل قطاع بما يناسب طبيعة عمله وأهدافه
          </p>
        </motion.div>

        {/* Industries Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card-interactive p-6 text-center group"
            >
              <div className={`w-14 h-14 rounded-2xl ${industry.color} flex items-center justify-center mx-auto mb-4 transition-transform group-hover:scale-110`}>
                <industry.icon className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-foreground mb-2">{industry.title}</h3>
              <p className="text-caption text-muted-foreground">{industry.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}