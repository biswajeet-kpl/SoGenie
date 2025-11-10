
import React from 'react';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

const Textarea: React.FC<TextareaProps> = ({ label, ...props }) => {
  const { name } = props;
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-neutral-700 mb-1">
        {label}
      </label>
      <textarea
        {...props}
        id={name}
        className="w-full px-3 py-2 border border-neutral-300 rounded-md shadow-sm placeholder-neutral-400 focus:outline-none focus:ring-primary focus:border-primary"
      />
    </div>
  );
};

export default Textarea;
