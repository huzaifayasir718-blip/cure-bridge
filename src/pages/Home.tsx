import React from 'react';
import { 
  ArrowRight, 
  Users, 
  Zap, 
  Award,
  PlayCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import TrustPulse from '../components/ui/TrustPulse';
import SectionShell from '../components/layout/SectionShell';
import ReducedMotionWrapper from '../components/layout/ReducedMotionWrapper';
import Hero from '../components/sections/Home/Hero';
import TrustBar from '../components/sections/Home/TrustBar';
import SpecialtyGrid from '../components/sections/Home/SpecialtyGrid';
import Testimonials from '../components/sections/Home/Testimonials';
import ForensicDiagnostic from '../components/sections/Home/ForensicDiagnostic';
import WhyDifferent from '../components/sections/Home/WhyDifferent';
import FinalCTA from '../components/sections/Home/FinalCTA';
import RevenueCalculator from '../components/tools/RevenueCalculator';

const Home = () => {
  return (
    <ReducedMotionWrapper>
      <div className="overflow-hidden">
        <TrustPulse />
        
        <TrustBar />

        <Hero />

        {/* Social Proof Strip */}
        <section className="py-12 bg-white border-y border-gray-100">
          <div className="container mx-auto px-6">
            <p className="text-center text-xs font-black text-muted-text uppercase tracking-[0.4em] mb-10">Trusted by Providers Using</p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
              <span className="text-2xl font-black tracking-tighter">athenahealth</span>
              <span className="text-2xl font-black tracking-tighter">eClinicalWorks</span>
              <span className="text-2xl font-black tracking-tighter">NextGen</span>
              <span className="text-2xl font-black tracking-tighter">AdvancedMD</span>
              <span className="text-2xl font-black tracking-tighter">Epic</span>
              <span className="text-2xl font-black tracking-tighter">Kareo</span>
            </div>
          </div>
        </section>

        <SectionShell id="diagnostic" theme="soft-ice">
          <ForensicDiagnostic />
        </SectionShell>

        <SectionShell id="why-different" theme="white">
          <WhyDifferent />
        </SectionShell>

        <SectionShell id="specialties" theme="soft-ice">
          <SpecialtyGrid />
        </SectionShell>

        <SectionShell id="testimonials" theme="white">
          <Testimonials />
        </SectionShell>

        <SectionShell id="calculator" theme="soft-ice">
          <div className="grid lg:grid-cols-3 gap-16 items-center">
            <div className="lg:col-span-1 space-y-8">
              <h2 className="text-5xl lg:text-6xl font-black text-primary-navy dark:text-white leading-[1.1]">
                Forensic <br />
                <span className="text-teal-accent">Recovery Estimator.</span>
              </h2>
              <p className="text-2xl text-primary-navy/80 dark:text-gray-300 leading-relaxed">
                Most practices are losing <span className="font-bold text-primary-navy dark:text-white">12-18% of their revenue</span> to unmanaged denials and coding errors. Use our forensic calculator to see your potential recovery.
              </p>
              <div className="p-8 bg-primary-navy rounded-[2rem] text-white shadow-xl">
                <p className="text-base font-bold opacity-70 mb-2">Average Client Result</p>
                <p className="text-4xl font-black text-teal-accent">+$18,400 / mo</p>
                <p className="text-sm mt-2 opacity-50">Based on $150k monthly collections</p>
              </div>
            </div>
            <div className="lg:col-span-2">
              <RevenueCalculator />
            </div>
          </div>
        </SectionShell>

        <SectionShell id="vsl" theme="white">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16 space-y-6">
              <h2 className="text-5xl lg:text-6xl font-black text-primary-navy dark:text-white tracking-tighter">Watch: The <span className="text-teal-accent italic">98% Guarantee</span> Explained</h2>
              <p className="text-2xl text-primary-navy/80 dark:text-gray-300 leading-relaxed">In 3 minutes, learn how we recover $15k+ per month for practices like yours.</p>
            </div>
            <div className="relative aspect-video rounded-[3rem] overflow-hidden shadow-premium group cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1920" 
                alt="Medical Billing Video Thumbnail" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary-navy/40 flex items-center justify-center group-hover:bg-primary-navy/30 transition-all">
                <div className="w-24 h-24 rounded-full bg-teal-accent text-white flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                  <PlayCircle size={48} fill="currentColor" />
                </div>
              </div>
            </div>
          </div>
        </SectionShell>

        <SectionShell id="final-cta" theme="navy">
          <FinalCTA />
        </SectionShell>
      </div>
    </ReducedMotionWrapper>
  );
};

export default Home;
