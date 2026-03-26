import content from "../../content.json";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { Solution } from "@/components/Solution";
import { Features } from "@/components/Features";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-grid">
      <Hero
        headline={content.hero.headline}
        subheadline={content.hero.subheadline}
        cta={content.hero.cta}
        ctaUrl={content.hero.ctaUrl}
        brandName={content.brand.name}
      />
      <Problem
        title={content.problem.title}
        description={content.problem.description}
      />
      <Solution
        title={content.solution.title}
        description={content.solution.description}
      />
      <Features features={content.features} />
      <CTA
        title={content.cta.title}
        description={content.cta.description}
        buttonText={content.cta.buttonText}
        collectEmail={content.cta.collectEmail}
      />
      <Footer text={content.footer.text} />
    </main>
  );
}
