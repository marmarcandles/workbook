import React from 'react';

const RuleOfThirdsDiagram: React.FC = () => {
  return (
    <div className="relative w-full h-full rounded-lg overflow-hidden shadow-lg">
      <img src="https://images.unsplash.com/photo-1596208311514-2c78b4a2d3d7?q=80&w=300&h=200&fit=crop" alt="Candle on a wooden surface" className="absolute inset-0 w-full h-full object-cover"/>
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {/* Vertical lines */}
        <line x1="33.33" y1="0" x2="33.33" y2="100" stroke="rgba(255,255,255,0.7)" strokeWidth="0.5" strokeDasharray="2 2" />
        <line x1="66.66" y1="0" x2="66.66" y2="100" stroke="rgba(255,255,255,0.7)" strokeWidth="0.5" strokeDasharray="2 2" />
        {/* Horizontal lines */}
        <line x1="0" y1="33.33" x2="100" y2="33.33" stroke="rgba(255,255,255,0.7)" strokeWidth="0.5" strokeDasharray="2 2" />
        <line x1="0" y1="66.66" x2="100" y2="66.66" stroke="rgba(255,255,255,0.7)" strokeWidth="0.5" strokeDasharray="2 2" />

        {/* Intersection points */}
        <circle cx="33.33" cy="33.33" r="1.5" fill="rgba(255,200,0,0.8)" />
        <circle cx="66.66" cy="33.33" r="1.5" fill="rgba(255,200,0,0.8)" />
        <circle cx="33.33" cy="66.66" r="1.5" fill="rgba(255,200,0,0.8)" />
        <circle cx="66.66" cy="66.66" r="1.5" fill="rgba(255,200,0,0.8)" />
      </svg>
    </div>
  );
};

export default RuleOfThirdsDiagram;