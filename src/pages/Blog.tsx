import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { 
  ArrowLeft,
  Calendar,
  Clock,
  User,
  Tag
} from "lucide-react";
import { Button } from "@/components/ui/button";

const featuredPost = {
  id: 1,
  title: "مستقبل الذكاء الاصطناعي في المملكة العربية السعودية: رؤية 2030",
  excerpt: "كيف يشكل الذكاء الاصطناعي مستقبل الاقتصاد السعودي ودوره في تحقيق أهداف رؤية 2030 الطموحة",
  image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=600&fit=crop",
  category: "الذكاء الاصطناعي",
  author: "د. سارة المنصور",
  date: "15 نوفمبر 2024",
  readTime: "8 دقائق",
};

const posts = [
  {
    id: 2,
    title: "دليلك الشامل لوكلاء الذكاء الاصطناعي في خدمة العملاء",
    excerpt: "اكتشف كيف يمكن لوكلاء الذكاء الاصطناعي تحسين تجربة عملائك وتقليل تكاليف الدعم",
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=600&h=400&fit=crop",
    category: "وكلاء الذكاء الاصطناعي",
    author: "م. خالد الشمري",
    date: "10 نوفمبر 2024",
    readTime: "6 دقائق",
  },
  {
    id: 3,
    title: "أتمتة العمليات: كيف توفر ملايين الساعات سنوياً",
    excerpt: "دراسة حالة عملية توضح الأثر الحقيقي لأتمتة العمليات على الشركات",
    image: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=600&h=400&fit=crop",
    category: "الأتمتة",
    author: "م. عبدالله الحربي",
    date: "5 نوفمبر 2024",
    readTime: "5 دقائق",
  },
  {
    id: 4,
    title: "التحول الرقمي: من أين تبدأ؟",
    excerpt: "خارطة طريق عملية للشركات التي ترغب في بدء رحلة التحول الرقمي",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop",
    category: "التحول الرقمي",
    author: "أ. نورة العتيبي",
    date: "1 نوفمبر 2024",
    readTime: "7 دقائق",
  },
  {
    id: 5,
    title: "GPT-4 وما بعده: مستقبل نماذج اللغة الكبيرة",
    excerpt: "نظرة تقنية على تطور نماذج الذكاء الاصطناعي وتأثيرها على الأعمال",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&h=400&fit=crop",
    category: "تقنية",
    author: "د. سارة المنصور",
    date: "25 أكتوبر 2024",
    readTime: "10 دقائق",
  },
  {
    id: 6,
    title: "أمان الذكاء الاصطناعي: تحديات وحلول",
    excerpt: "كيف تضمن أمان تطبيقات الذكاء الاصطناعي وتحمي بياناتك",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop",
    category: "الأمان",
    author: "م. خالد الشمري",
    date: "20 أكتوبر 2024",
    readTime: "6 دقائق",
  },
];

const categories = [
  "الكل",
  "الذكاء الاصطناعي",
  "الأتمتة",
  "التحول الرقمي",
  "وكلاء الذكاء الاصطناعي",
  "تقنية",
  "الأمان",
];

const Blog = () => {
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
              المدونة
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              رؤى ومعرفة في
              <span className="text-gradient"> عالم التقنية</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              مقالات متخصصة ودراسات حالة وأحدث الأخبار في مجال الذكاء الاصطناعي والتحول الرقمي
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  category === "الكل"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Link to={`/blog/${featuredPost.id}`} className="group block">
              <div className="grid lg:grid-cols-2 gap-8 items-center p-6 rounded-3xl bg-gradient-card border border-border hover:border-primary/30 transition-all">
                <div className="aspect-video rounded-2xl overflow-hidden">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4">
                    {featuredPost.category}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                    {featuredPost.title}
                  </h2>
                  <p className="text-muted-foreground mb-6">{featuredPost.excerpt}</p>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      {featuredPost.author}
                    </span>
                    <span className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {featuredPost.date}
                    </span>
                    <span className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      {featuredPost.readTime}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="py-16 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={`/blog/${post.id}`} className="group block h-full">
                  <article className="h-full p-4 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all">
                    <div className="aspect-video rounded-xl overflow-hidden mb-4">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <Tag className="w-4 h-4 text-primary" />
                      <span className="text-xs text-primary font-medium">{post.category}</span>
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{post.author}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                    </div>
                  </article>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              تحميل المزيد من المقالات
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-glow opacity-30" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              اشترك في نشرتنا البريدية
            </h2>
            <p className="text-muted-foreground mb-8">
              احصل على أحدث المقالات والأخبار مباشرة في بريدك الإلكتروني
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="بريدك الإلكتروني"
                className="flex-1 px-4 py-3 rounded-xl bg-card border border-border focus:border-primary outline-none transition-colors"
                dir="ltr"
              />
              <Button variant="hero" size="lg">
                اشتراك
              </Button>
            </form>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
