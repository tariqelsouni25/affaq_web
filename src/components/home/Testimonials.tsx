import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft, Quote } from "lucide-react";

const testimonials = [
  {
    name: "أ. أحمد الفهد",
    role: "الرئيس التنفيذي",
    company: "شركة المستقبل للتقنية",
    content: "تعاوننا مع آفاق المستقبل كان نقطة تحول حقيقية. البرامج التدريبية رفعت كفاءة فريقنا بنسبة 40% خلال 6 أشهر فقط.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
  },
  {
    name: "د. سارة العتيبي",
    role: "مديرة البرامج التنموية",
    company: "مؤسسة خيرية رائدة",
    content: "فريق آفاق المستقبل يتميز بالاحترافية والفهم العميق لاحتياجات القطاع غير الربحي. نجحوا في تطوير برامجنا التنموية بشكل ملموس.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face",
  },
  {
    name: "م. محمد الشمري",
    role: "مدير الموارد البشرية",
    company: "جهة حكومية",
    content: "اختيارنا لآفاق المستقبل كان القرار الصحيح. برامج التدريب والتأهيل حسّنت من أداء موظفينا وزادت رضاهم الوظيفي.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
  },
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-advance testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="section-padding bg-gradient-subtle relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="badge-primary mb-4">آراء شركائنا</span>
          <h2 className="text-headline text-foreground mb-4">
            قصص نجاح ملهمة
          </h2>
          <p className="text-body-lg text-muted-foreground max-w-xl mx-auto">
            نفخر بثقة شركائنا ونسعى دائماً لتجاوز توقعاتهم
          </p>
        </motion.div>

        {/* Testimonial Slider */}
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="p-8 md:p-10 rounded-3xl bg-card border border-border shadow-card"
              >
                <Quote className="w-10 h-10 text-primary/20 mb-6" />
                
                <p className="text-lg md:text-xl text-foreground leading-relaxed mb-8">
                  "{testimonials[currentIndex].content}"
                </p>

                <div className="flex items-center gap-4">
                  <img
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    className="w-14 h-14 rounded-full object-cover ring-2 ring-primary/20"
                  />
                  <div>
                    <h4 className="font-bold text-foreground">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {testimonials[currentIndex].role}، {testimonials[currentIndex].company}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prev}
                className="w-11 h-11 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-all duration-300 shadow-sm"
                aria-label="Previous testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              
              <div className="flex items-center gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex 
                        ? "bg-primary w-6" 
                        : "bg-border w-2 hover:bg-primary/50"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="w-11 h-11 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-all duration-300 shadow-sm"
                aria-label="Next testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}