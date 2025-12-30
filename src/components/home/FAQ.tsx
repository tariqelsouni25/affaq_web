import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "ما هي المجالات التي تعمل فيها مؤسسة آفاق المستقبل؟",
    answer: "نعمل في ستة مجالات رئيسية: التنمية المجتمعية، التدريب والتأهيل، المسؤولية الاجتماعية، احتضان المشاريع الريادية، توظيف الذكاء الاصطناعي، والتواصل المؤسسي.",
  },
  {
    question: "كيف يمكنني الاستفادة من برامج التدريب؟",
    answer: "يمكنكم التسجيل في برامجنا التدريبية من خلال التواصل المباشر معنا أو زيارة مركز التدريب. نقدم برامج للأفراد والمؤسسات بشهادات معتمدة.",
  },
  {
    question: "هل تقدمون خدمات للقطاع الحكومي؟",
    answer: "نعم، نتعاون مع الجهات الحكومية في تنفيذ البرامج التنموية وتدريب الكوادر وتقديم الاستشارات في مجالات التحول الرقمي والذكاء الاصطناعي.",
  },
  {
    question: "كيف يمكنني تقديم مشروعي لحاضنة الأعمال؟",
    answer: "يمكنكم التقديم عبر نموذج الاحتضان على موقعنا أو التواصل مع مركز الحاضنات. نقيّم المشاريع بناءً على الابتكار والجدوى والأثر المجتمعي.",
  },
  {
    question: "ما هي الشراكات المتاحة مع المؤسسة؟",
    answer: "نقدم عدة نماذج للشراكة: شراكات استراتيجية، رعاية البرامج، التعاون في المشاريع التنموية، والشراكات التقنية. تواصلوا معنا لمناقشة الفرص.",
  },
  {
    question: "كيف تضمنون جودة البرامج والخدمات؟",
    answer: "نطبق معايير جودة صارمة ونقيس الأثر بشكل مستمر. نستخدم منهجيات عالمية معتمدة ونطور برامجنا بناءً على التغذية الراجعة والنتائج.",
  },
  {
    question: "هل يمكن للمنظمات غير الربحية الاستفادة من خدماتكم؟",
    answer: "بالتأكيد، نقدم برامج خاصة للمنظمات غير الربحية تشمل التدريب وبناء القدرات والاستشارات بأسعار تفضيلية أو مجانية حسب الحالة.",
  },
  {
    question: "كيف يمكنني التطوع مع المؤسسة؟",
    answer: "نرحب بالمتطوعين في مختلف برامجنا ومبادراتنا. يمكنكم التسجيل في برنامج التطوع عبر موقعنا أو التواصل مع مركز المسؤولية الاجتماعية.",
  },
  {
    question: "هل تقدمون استشارات في الذكاء الاصطناعي؟",
    answer: "نعم، مركز الذكاء الاصطناعي يقدم استشارات متخصصة للمؤسسات في تطبيقات الذكاء الاصطناعي، تحليل البيانات، والأتمتة الذكية.",
  },
  {
    question: "كيف يمكنني التواصل معكم؟",
    answer: "يمكنكم التواصل معنا عبر نموذج التواصل في الموقع، البريد الإلكتروني، أو الهاتف. فريقنا متاح للرد على استفساراتكم خلال أوقات العمل الرسمية.",
  },
];

export function FAQ() {
  return (
    <section className="section-padding bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="badge-primary mb-4">الأسئلة الشائعة</span>
            <h2 className="text-headline text-foreground mb-4">
              إجابات لأسئلتكم
            </h2>
            <p className="text-body-lg text-muted-foreground">
              نجيب على أكثر الأسئلة شيوعاً حول خدماتنا وبرامجنا
            </p>
          </motion.div>

          {/* FAQ Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border border-border rounded-2xl px-6 bg-card shadow-sm data-[state=open]:border-primary/20 data-[state=open]:shadow-md transition-all"
                >
                  <AccordionTrigger className="text-foreground hover:text-primary text-right py-5 hover:no-underline font-medium">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
}