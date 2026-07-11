import { ReactNode } from 'react';

export interface SettingsFormData {
  name: string;
  email: string;
  darkMode: boolean;
}

export interface ValidationErrors {
  name?: string;
  email?: string;
}

export interface InputProps {
  id: string;
  label: string;
  type: 'text' | 'email' | 'password';
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  error?: string;
  required?: boolean;
  icon?: ReactNode;
  placeholder?: string;
}

export interface CheckboxProps {
  id: string;
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export interface ButtonProps {
  children: ReactNode;
  onClick: () => void;
  disabled?: boolean;
  loading?: boolean;
  type?: 'button' | 'submit';
  variant?: 'primary' | 'secondary';
  icon?: ReactNode;
  fullWidth?: boolean;
}
