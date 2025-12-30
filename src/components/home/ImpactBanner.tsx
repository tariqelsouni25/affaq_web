import { motion } from "framer-motion";
import impactBannerImage from "@/assets/impact-banner.jpg";

export function ImpactBanner() {
  return (
    <section className="relative overflow-hidden">
      {/* Background Image */}
      <div className="relative h-[320px] md:h-[400px] overflow-hidden group">
        <motion.img
          src={impactBannerImage}
          alt="فريق عمل احترافي في اجتماع مشترك"
          className="w-full h-full object-cover"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />

        {/* Shadow Overlay */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/20 to-transparent" />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-l from-[#169288]/90 via-[#169288]/75 to-[#169288]/60" />

        {/* Content */}
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center md:text-right max-w-3xl md:mr-auto"
            >
              {/* Badge */}
              <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 text-white text-sm font-medium mb-4 backdrop-blur-sm">
                قصص النجاح
              </span>

              {/* Headline */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                مشاريع حققت أثراً ملموساً
              </h2>

              {/* Subheadline */}
              <p className="text-lg md:text-xl text-white/90 max-w-2xl md:mr-0 mx-auto leading-relaxed">
                نفخر بشراكاتنا مع مختلف القطاعات لتحقيق نتائج استثنائية
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
