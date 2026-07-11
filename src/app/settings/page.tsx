'use client';

import { useState, useRef, useEffect } from 'react';
import Input from '@/components/ui/Input';
import Checkbox from '@/components/ui/Checkbox';
import Button from '@/components/ui/Button';
import { SettingsFormData, ValidationErrors } from '@/types/settings';
import { validateName, validateEmail, hasErrors } from '@/lib/validation';

export default function Settings() {
  const [formData, setFormData] = useState<SettingsFormData>({
    name: '',
    email: '',
    darkMode: false,
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const successTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (successTimeoutRef.current) {
        clearTimeout(successTimeoutRef.current);
      }
    };
  }, []);

  const handleNameBlur = () => {
    const error = validateName(formData.name);
    setErrors((prev) => {
      const newErrors = { ...prev };
      if (error) {
        newErrors.name = error;
      } else {
        delete newErrors.name;
      }
      return newErrors;
    });
  };

  const handleEmailBlur = () => {
    const error = validateEmail(formData.email);
    setErrors((prev) => {
      const newErrors = { ...prev };
      if (error) {
        newErrors.email = error;
      } else {
        delete newErrors.email;
      }
      return newErrors;
    });
  };

  const handleSubmit = async () => {
    const nameError = validateName(formData.name);
    const emailError = validateEmail(formData.email);

    const validationErrors: ValidationErrors = {};
    if (nameError) validationErrors.name = nameError;
    if (emailError) validationErrors.email = emailError;

    setErrors(validationErrors);

    if (hasErrors(validationErrors)) {
      return;
    }

    setIsSubmitting(true);
    setShowSuccess(false);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      console.log('Saved settings:', formData);
      setShowSuccess(true);

      if (successTimeoutRef.current) {
        clearTimeout(successTimeoutRef.current);
      }
      successTimeoutRef.current = setTimeout(() => setShowSuccess(false), 3000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">User Settings</h1>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
        >
          <Input
            id="name"
            label="Name"
            type="text"
            value={formData.name}
            onChange={(value) => setFormData({ ...formData, name: value })}
            onBlur={handleNameBlur}
            error={errors.name}
            required
          />

          <Input
            id="email"
            label="Email"
            type="email"
            value={formData.email}
            onChange={(value) => setFormData({ ...formData, email: value })}
            onBlur={handleEmailBlur}
            error={errors.email}
            required
          />

          <Checkbox
            id="darkMode"
            label="Enable Dark Mode"
            checked={formData.darkMode}
            onChange={(checked) => setFormData({ ...formData, darkMode: checked })}
          />

          {showSuccess && (
            <div
              className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-md"
              role="status"
              aria-live="polite"
            >
              Settings saved successfully!
            </div>
          )}

          <Button
            type="submit"
            onClick={() => {}}
            disabled={isSubmitting}
            loading={isSubmitting}
          >
            Save Settings
          </Button>
        </form>
      </div>
    </div>
  );
}
