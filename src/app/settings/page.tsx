'use client';

import { useState, useRef, useEffect } from 'react';
import { User, Mail, Save, CheckCircle2 } from 'lucide-react';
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
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-3 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            User Settings
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your account preferences and personal information
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-6 sm:p-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
            className="space-y-6"
          >
            {/* Name Input */}
            <Input
              id="name"
              label="Full Name"
              type="text"
              value={formData.name}
              onChange={(value) => setFormData({ ...formData, name: value })}
              onBlur={handleNameBlur}
              error={errors.name}
              required
              icon={<User className="w-5 h-5" />}
              placeholder="John Doe"
            />

            {/* Email Input */}
            <Input
              id="email"
              label="Email Address"
              type="email"
              value={formData.email}
              onChange={(value) => setFormData({ ...formData, email: value })}
              onBlur={handleEmailBlur}
              error={errors.email}
              required
              icon={<Mail className="w-5 h-5" />}
              placeholder="john@example.com"
            />

            {/* Dark Mode Toggle */}
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <Checkbox
                id="darkMode"
                label="Enable Dark Mode"
                description="Toggle between light and dark theme"
                checked={formData.darkMode}
                onChange={(checked) => setFormData({ ...formData, darkMode: checked })}
              />
            </div>

            {/* Success Message */}
            {showSuccess && (
              <div
                className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400 rounded-xl animate-slide-down"
                role="status"
                aria-live="polite"
              >
                <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                <span className="font-medium">Settings saved successfully!</span>
              </div>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              onClick={() => {}}
              disabled={isSubmitting}
              loading={isSubmitting}
              icon={<Save className="w-4 h-4" />}
              fullWidth
            >
              Save Settings
            </Button>
          </form>
        </div>

        {/* Info Card */}
        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl">
          <p className="text-sm text-blue-800 dark:text-blue-300">
            <strong>Demo Note:</strong> This is a demonstration form. Your data is not being sent to any server.
          </p>
        </div>
      </div>
    </div>
  );
}
