import { Field, ErrorMessage } from "formik";

interface InputProps {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  className?: string;
}

export default function Input({
  name,
  label,
  type = "text",
  placeholder,
  className = "",
}: InputProps) {
  return (
    <div className={className}>
      <label htmlFor={name} className="block text-sm font-medium mb-1">
        {label}
      </label>
      <Field
        type={type}
        name={name}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        placeholder={placeholder}
      />
      <ErrorMessage
        name={name}
        component="div"
        className="text-red-500 text-sm mt-1"
      />
    </div>
  );
}
