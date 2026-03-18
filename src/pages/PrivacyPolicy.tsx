import React from 'react';
import { motion } from 'framer-motion';

const PrivacyPolicy = () => {
  return (
    <div className="pt-20">
      <section className="bg-soft-ice py-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <h1 className="text-5xl font-display font-black text-primary-navy">Privacy Policy</h1>
            <p className="text-muted-text">Last Updated: March 17, 2024</p>
            
            <div className="prose prose-lg max-w-none text-muted-text space-y-8">
              <section>
                <h2 className="text-2xl font-bold text-primary-navy">1. Introduction</h2>
                <p>Cure Bridge RCM ("we," "our," or "us") is committed to protecting the privacy and security of your personal information. This Privacy Policy describes how we collect, use, and disclose information through our website and services.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary-navy">2. Information We Collect</h2>
                <p>We may collect personal information that you provide directly to us, such as your name, email address, phone number, and practice information when you request a consultation or audit.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary-navy">3. HIPAA Compliance</h2>
                <p>As a business associate in the healthcare industry, we are fully committed to maintaining the privacy and security of protected health information (PHI) in accordance with the Health Insurance Portability and Accountability Act (HIPAA).</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary-navy">4. Use of Information</h2>
                <p>We use the information we collect to provide and improve our services, communicate with you, and ensure compliance with legal and regulatory requirements.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary-navy">5. Security</h2>
                <p>We implement industry-standard security measures, including encryption and access controls, to protect your information from unauthorized access or disclosure.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary-navy">6. Contact Us</h2>
                <p>If you have any questions about this Privacy Policy, please contact us at privacy@curebridgercm.com.</p>
              </section>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
