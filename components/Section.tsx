
import React from 'react';

interface SectionProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ title, subtitle, children }) => {
  return (
    <section className="my-12 py-8 border-t border-stone-200">
      <h2 className="text-3xl md:text-4xl font-bold text-amber-900 font-cormorant">{title}</h2>
      <p className="text-lg text-stone-500 mb-8">{subtitle}</p>
      {children}
    </section>
  );
};

export default Section;
