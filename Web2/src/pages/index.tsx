import React from 'react';
import Head from 'next/head';
import Hero from '@/components/InterestYield/HeroPlaceholder';
import Intro from '@/components/InterestYield/Intro';
import SimpleInterestCalculator from '@/components/InterestYield/Calculators/SimpleInterestCalculator';
import CompoundInterestCalculator from '@/components/InterestYield/Calculators/CompoundInterestCalculator';
import InteractiveSimulator from '@/components/InterestYield/Simulators/InteractiveSimulator';
import CaseStudies from '@/components/InterestYield/CaseStudies';
import SEOTextLarge from '@/components/InterestYield/SEOTextLarge';

export default function Home() {
  return (
    <>
      <Head>
        <title>InterestYield — Interest & Yield Calculators and Simulations</title>
        <meta name="description" content="Comprehensive interest & yield calculators, Monte Carlo simulators and portfolio tools." />
      </Head>
      <section className="mb-6">
        <Hero
          title="Master Interest & Yield"
          subtitle="Advanced calculators and Monte Carlo simulators for investors, savers, and financial planners."
          ctaText="Get Started — It's Free"
          ctaHref="/pricing"
          imageSrc="https://images.unsplash.com/photo-1523289333742-bea2c4fd3a9b"
        />
      </section>

      <Intro />

      <section className="grid md:grid-cols-2 gap-6 mt-8">
        <SimpleInterestCalculator defaultPrincipal={10000} defaultRate={5} defaultTime={10} />
        <CompoundInterestCalculator defaultPrincipal={10000} defaultRate={5} defaultTime={10} defaultFrequency={12} />
      </section>

      <section className="mt-8">
        <h3 className="text-xl font-semibold">Interactive Simulator</h3>
        <InteractiveSimulator initialPrincipal={10000} contributions={{ amount: 200, frequency: 'monthly' }} />
      </section>

      <CaseStudies />

      <SEOTextLarge />
    </>
  );
}
