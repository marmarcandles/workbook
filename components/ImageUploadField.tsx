import React from 'react';

interface ImageUploadFieldProps {
  label: string;
  name: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  previewUrl: string | null;
}

const ImageUploadField: React.FC<ImageUploadFieldProps> = ({ label, name, onChange, previewUrl }) => {
  const fileInputId = `file-input-${name}`;
  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-stone-700 mb-1">
        {label}
      </label>
      <div className="mt-2 flex items-center gap-4">
        {previewUrl ? (
          <img src={previewUrl} alt="Preview" className="w-24 h-24 rounded-md object-cover border border-stone-300" />
        ) : (
          <div className="w-24 h-24 rounded-md bg-stone-100 border border-stone-300 flex items-center justify-center text-stone-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
        <label htmlFor={fileInputId} className="cursor-pointer bg-white py-2 px-3 border border-stone-300 rounded-md shadow-sm text-sm leading-4 font-medium text-stone-700 hover:bg-stone-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500">
          <span>Choose File</span>
          <input id={fileInputId} name={name} type="file" className="sr-only" onChange={onChange} accept="image/*" />
        </label>
      </div>
    </div>
  );
};

export default ImageUploadField;