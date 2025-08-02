// src/components/Input.tsx
import React from 'react';

type Props = {
  label: string;
  name: string;
  type?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  error?: string;
  touched?: boolean;
  register?: any; // для React Hook Form
};

const Input: React.FC<Props> = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  onBlur,
  error,
  touched,
  register,
}) => {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <label htmlFor={name} style={{ display: 'block', marginBottom: '.25rem' }}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        {...(register ? register(name) : {})}
        style={{
          padding: '0.5rem',
          width: '100%',
          border: error && touched ? '1px solid red' : '1px solid #ccc',
          borderRadius: '4px',
        }}
      />
      {touched && error && <div style={{ color: 'red', marginTop: '.25rem' }}>{error}</div>}
    </div>
  );
};

export default Input;
