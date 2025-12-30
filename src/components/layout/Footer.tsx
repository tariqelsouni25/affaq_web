import { Link } from "react-router-dom";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Twitter, 
  Instagram,
  ArrowUpLeft
} from "lucide-react";
import logoBrand from "@/assets/logo-brand.jpg";

const footerLinks = {
  centers: [
    { name: "مركز التنمية", href: "/services#development" },
    { name: "مركز التدريب", href: "/services#training" },
    { name: "مركز المسؤولية الاجتماعية", href: "/services#social" },
    { name: "مركز الحاضنات", href: "/services#incubators" },
    { name: "مركز الذكاء الاصطناعي", href: "/services#ai" },
  ],
  company: [
    { name: "من نحن", href: "/about" },
    { name: "قصص النجاح", href: "/case-studies" },
    { name: "المدونة", href: "/blog" },
    { name: "تواصل معنا", href: "/contact" },
  ],
  solutions: [
    { name: "للشركات", href: "/solutions#enterprise" },
    { name: "للمنظمات", href: "/solutions#ngo" },
    { name: "للتعليم", href: "/solutions#education" },
    { name: "للقطاع الحكومي", href: "/solutions#government" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-navy text-navy-foreground border-t border-white/10">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-6">
              <img 
                src={logoBrand} 
                alt="آفاق المستقبل" 
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-white/70 mb-6 max-w-sm leading-relaxed text-sm">
              مؤسسة تنموية رائدة تهدف إلى بناء مجتمع مستدام من خلال التنمية الشاملة والتدريب والمسؤولية الاجتماعية والذكاء الاصطناعي
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-primary flex items-center justify-center transition-all duration-300 border border-white/10 hover:border-primary"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-primary flex items-center justify-center transition-all duration-300 border border-white/10 hover:border-primary"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-primary flex items-center justify-center transition-all duration-300 border border-white/10 hover:border-primary"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links Sections */}
          <div>
            <h4 className="text-white font-bold mb-5 text-sm">المراكز</h4>
            <ul className="space-y-3">
              {footerLinks.centers.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-white/60 hover:text-primary transition-colors flex items-center gap-2 group text-sm"
                  >
                    <ArrowUpLeft className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-5 text-sm">المؤسسة</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-white/60 hover:text-primary transition-colors flex items-center gap-2 group text-sm"
                  >
                    <ArrowUpLeft className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-5 text-sm">تواصل معنا</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-white/60 text-sm">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <span>info@afaaq.org</span>
              </li>
              <li className="flex items-center gap-3 text-white/60 text-sm">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <span dir="ltr">+966 50 000 0000</span>
              </li>
              <li className="flex items-start gap-3 text-white/60 text-sm">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>المملكة العربية السعودية</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm">
            © {new Date().getFullYear()} مؤسسة آفاق المستقبل للتنمية والتدريب. جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-6 text-sm">
            <Link to="/privacy" className="text-white/50 hover:text-primary transition-colors">
              سياسة الخصوصية
            </Link>
            <Link to="/terms" className="text-white/50 hover:text-primary transition-colors">
              الشروط والأحكام
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}