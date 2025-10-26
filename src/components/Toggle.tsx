'use client';

interface ToggleProps {
  isToggled: boolean;
  onToggle: () => void;
  label?: string;
}

export default function Toggle({ isToggled, onToggle, label }: ToggleProps) {
  return (
    <div className="flex items-center">
      {label && <span className="mr-2 text-sm">{label}</span>}
      <button
        className={`relative inline-flex h-6 w-12 items-center rounded-full transition-colors ${
          isToggled ? 'bg-[#10d5c2]' : 'bg-gray-300'
        }`}
        onClick={onToggle}
        aria-pressed={isToggled}
        type="button"
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
            isToggled ? 'translate-x-7' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
}