import React from 'react';
import { motion } from 'framer-motion';

const Terms = () => {
  return (
    <div className="pt-20">
      <section className="bg-soft-ice py-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <h1 className="text-5xl font-display font-black text-primary-navy">Terms of Service</h1>
            <p className="text-muted-text">Last Updated: March 17, 2024</p>
            
            <div className="prose prose-lg max-w-none text-muted-text space-y-8">
              <section>
                <h2 className="text-2xl font-bold text-primary-navy">1. Acceptance of Terms</h2>
                <p>By accessing or using the Cure Bridge RCM website and services, you agree to be bound by these Terms of Service.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary-navy">2. Description of Services</h2>
                <p>Cure Bridge RCM provides revenue cycle management services, including billing, coding, and denial management, to healthcare providers.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary-navy">3. User Responsibilities</h2>
                <p>Users are responsible for providing accurate and complete information and for maintaining the confidentiality of their account credentials.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary-navy">4. Limitation of Liability</h2>
                <p>To the maximum extent permitted by law, Cure Bridge RCM shall not be liable for any indirect, incidental, or consequential damages arising out of the use of our services.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary-navy">5. Governing Law</h2>
                <p>These Terms of Service shall be governed by and construed in accordance with the laws of the state in which Cure Bridge RCM is headquartered.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary-navy">6. Changes to Terms</h2>
                <p>We reserve the right to modify these Terms of Service at any time. Your continued use of our services after such modifications constitutes your acceptance of the new terms.</p>
              </section>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Terms;
