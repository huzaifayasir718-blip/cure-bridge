import React from 'react';
import { HeartPulse, Stethoscope, Brain, Users, Activity, Accessibility } from 'lucide-react';
import SpecialtyCard from '../../ui/SpecialtyCard';

const specialties = [
  { 
    title: 'Cardiology', 
    icon: HeartPulse, 
    denialInsight: 'High risk of medical necessity denials for complex imaging.',
    link: '/specialties/cardiology'
  },
  { 
    title: 'OB/GYN', 
    icon: Stethoscope, 
    denialInsight: 'Frequent global billing errors in prenatal care bundles.',
    link: '/specialties/obgyn'
  },
  { 
    title: 'Mental Health', 
    icon: Brain, 
    denialInsight: 'Time-based coding gaps lead to 15% revenue leakage.',
    link: '/specialties/mental-health'
  },
  { 
    title: 'Family Medicine', 
    icon: Users, 
    denialInsight: 'Undercoding of E/M levels during wellness visits.',
    link: '/specialties/family-medicine'
  },
  { 
    title: 'Orthopedics', 
    icon: Activity, 
    denialInsight: 'Modifier 25 and 59 misuse causing surgical rejections.',
    link: '/specialties/orthopedics'
  },
  { 
    title: 'Pediatrics', 
    icon: Accessibility, 
    denialInsight: 'Immunization and preventive care bundle miscoding.',
    link: '/specialties/pediatrics'
  },
];

const SpecialtyGrid = () => {
  return (
    <div className="space-y-16">
      <div className="text-center max-w-4xl mx-auto space-y-6">
        <h2 className="text-5xl lg:text-6xl font-black text-primary-navy dark:text-white tracking-tight leading-tight">
          Specialty-Specific <span className="text-teal-accent">Coding Units.</span>
        </h2>
        <p className="text-2xl text-primary-navy/80 dark:text-gray-300 leading-relaxed">
          We deploy dedicated forensic billing units for every major medical field to ensure maximum clinical specificity and zero coding gaps.
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {specialties.map((specialty, index) => (
          <SpecialtyCard key={index} {...specialty} />
        ))}
      </div>
    </div>
  );
};

export default SpecialtyGrid;
