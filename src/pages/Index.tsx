import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustedBy } from "@/components/home/TrustedBy";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { ImpactBanner } from "@/components/home/ImpactBanner";
import { CaseStudies } from "@/components/home/CaseStudies";
import { HowWeWork } from "@/components/home/HowWeWork";
import { Industries } from "@/components/home/Industries";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { Testimonials } from "@/components/home/Testimonials";
import { FAQ } from "@/components/home/FAQ";
import { CTASection } from "@/components/home/CTASection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <TrustedBy />
      <ServicesPreview />
      <ImpactBanner />
      <CaseStudies />
      <HowWeWork />
      <Industries />
      <WhyChooseUs />
      <Testimonials />
      <FAQ />
      <CTASection />
    </Layout>
  );
};

export default Index;
