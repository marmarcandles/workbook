
import React from 'react';

interface ColorTheoryCardProps {
  color: string;
  name: string;
  description: string;
  examples: string;
  textColor?: string;
}

const ColorTheoryCard: React.FC<ColorTheoryCardProps> = ({ color, name, description, examples, textColor = 'text-white' }) => {
  return (
    <div 
      className={`rounded-lg p-4 shadow-md flex flex-col justify-between h-48 ${textColor}`}
      style={{ backgroundColor: color }}
    >
      <div>
        <h5 className="font-bold text-lg">{name}</h5>
        <p className="text-sm mt-1">{description}</p>
      </div>
      <p className="text-xs font-semibold opacity-80">e.g. {examples}</p>
    </div>
  );
};

export default ColorTheoryCard;
