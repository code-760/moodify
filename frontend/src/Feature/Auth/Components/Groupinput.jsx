import React from 'react';

export default function Groupinput({
  label,
  id,
  type = 'text', // Defaults to text if not provided
  placeholder,
  value,
  onChange,
  className,
}) {
  return (
    <div>
      {/* Fixed the typo from lebal to id */}
      <label htmlFor={id}>{label}</label>
      <input type={type} id={id} value={value} onChange={onChange} placeholder={placeholder} className={className} />
    </div>
  );
}
