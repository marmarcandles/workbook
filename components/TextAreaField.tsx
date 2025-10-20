
import React from 'react';

interface TextAreaFieldProps {
  label: string;
  description?: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  rows?: number;
  placeholder?: string;
}

const TextAreaField: React.FC<TextAreaFieldProps> = ({ label, description, name, value, onChange, rows = 4, placeholder = "" }) => {
  return (
    <div className="w-full">
      <label htmlFor={name} className="block text-sm font-medium text-stone-700">
        {label}
      </label>
      {description && <p className="text-xs text-stone-500 mb-1">{description}</p>}
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        rows={rows}
        placeholder={placeholder}
        className="block w-full px-4 py-2 bg-stone-50 border border-stone-300 rounded-md shadow-sm placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-shadow"
      />
    </div>
  );
};

export default TextAreaField;
