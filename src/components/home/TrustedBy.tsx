import { motion } from "framer-motion";

const partners = [
  { name: "وزارة الموارد البشرية" },
  { name: "جامعة الملك سعود" },
  { name: "مؤسسة الملك خالد الخيرية" },
  { name: "برنامج التحول الوطني" },
  { name: "صندوق تنمية الموارد البشرية" },
  { name: "الغرفة التجارية" },
];

export function TrustedBy() {
  return (
    <section className="py-12 md:py-16 border-y border-border bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <p className="text-caption text-muted-foreground uppercase tracking-widest font-medium">
            شركاؤنا في النجاح
          </p>
        </motion.div>

        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="text-muted-foreground/60 hover:text-foreground transition-colors duration-300"
            >
              <span className="font-medium text-sm md:text-base">{partner.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}