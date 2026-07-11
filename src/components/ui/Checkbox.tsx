import { CheckboxProps } from '@/types/settings';

export default function Checkbox({ id, label, checked, onChange }: CheckboxProps) {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="flex items-center cursor-pointer">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
        />
        <span className="ml-2 text-sm font-medium">{label}</span>
      </label>
    </div>
  );
}
