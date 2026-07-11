import { CheckboxProps } from '@/types/settings';

export default function Checkbox({ id, label, description, checked, onChange }: CheckboxProps) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex items-center h-6">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="w-5 h-5 text-blue-600 bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-600 rounded focus:ring-2 focus:ring-blue-500 focus:ring-offset-0 cursor-pointer transition-all hover:border-blue-500"
        />
      </div>
      <div className="flex-1">
        <label htmlFor={id} className="block text-sm font-semibold text-gray-700 dark:text-gray-300 cursor-pointer">
          {label}
        </label>
        {description && (
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
