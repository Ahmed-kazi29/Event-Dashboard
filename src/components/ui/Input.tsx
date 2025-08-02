import { Field, ErrorMessage } from "formik";
import React from "react";

interface InputProps {
  name?: string;
  label?: string;
  type?: string;
  placeholder?: string;
  className?: string;
  // For controlled component usage (non-Formik)
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  disabled?: boolean;
  id?: string;
}

export default function Input({
  name,
  label,
  type = "text",
  placeholder,
  className = "",
  value,
  onChange,
  error,
  disabled = false,
  id,
}: InputProps) {
  // If value and onChange are provided, use as controlled component
  const isControlled = value !== undefined && onChange !== undefined;

  const inputClasses = `w-full px-3 py-2 border border-white bg-transparent text-white rounded-md focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent placeholder-gray-400 disabled:bg-gray-800 disabled:cursor-not-allowed ${
    error ? "border-red-500" : ""
  }`;

  if (isControlled) {
    return (
      <div className={className}>
        {label && (
          <label
            htmlFor={id || name}
            className="block text-sm font-medium text-white mb-1"
          >
            {label}
          </label>
        )}
        <input
          id={id || name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={inputClasses}
        />
        {error && <div className="text-red-400 text-sm mt-1">{error}</div>}
      </div>
    );
  }

  // Formik mode
  if (!name) {
    throw new Error("name prop is required when not using controlled mode");
  }

  return (
    <div className={className}>
      <label
        htmlFor={name}
        className="block text-sm font-medium text-white mb-1"
      >
        {label}
      </label>
      <Field
        type={type}
        name={name as string}
        className={inputClasses}
        placeholder={placeholder}
        disabled={disabled}
      />
      <ErrorMessage
        name={name as string}
        component="div"
        className="text-red-400 text-sm mt-1"
      />
    </div>
  );
}
