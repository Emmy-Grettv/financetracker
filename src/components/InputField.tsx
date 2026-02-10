import React from 'react';
import { Field, FieldProps } from 'formik';
import { Eye, EyeOff } from 'lucide-react';

interface InputFieldProps {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  className?: string;
}

const InputField: React.FC<InputFieldProps> = ({
  name,
  label,
  type = 'text',
  placeholder,
  required = false,
  className = '',
}) => {
  const [showPassword, setShowPassword] = React.useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <Field name={name}>
      {({ field, form, meta }: FieldProps) => (
        <div className={`mb-4 ${className}`}>
          <label 
            htmlFor={name} 
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
          <div className="relative">
            <input
              {...field}
              type={type === 'password' && showPassword ? 'text' : type}
              id={name}
              placeholder={placeholder}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white text-gray-900 placeholder-gray-500 ${
                meta.touched && meta.error
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
              aria-invalid={meta.touched && meta.error ? 'true' : 'false'}
              aria-describedby={`${name}-error`}
            />
            {type === 'password' && (
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-full p-1"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>
            )}
          </div>
          {meta.touched && meta.error && (
            <p 
              id={`${name}-error`}
              className="mt-1 text-sm text-red-600 font-medium"
              role="alert"
            >
              {meta.error}
            </p>
          )}
        </div>
      )}
    </Field>
  );
};

export default InputField;
