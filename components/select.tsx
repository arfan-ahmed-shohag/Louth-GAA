import { ChevronDown } from "./icons";

export function Select<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <label className="flex min-w-0 flex-1 items-center justify-end gap-4 lg:block lg:w-72 lg:flex-none">
      <span className="text-sm font-bold">{label}</span>
      <span className="relative block w-48 min-w-0 lg:mt-1.5 lg:w-auto">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value as T)}
          className="h-11 dropdown w-full truncate border border-line bg-mist pr-9 pl-2 text-sm font-bold uppercase lg:h-12 lg:bg-white lg:pr-11 lg:pl-4 lg:text-base lg:font-medium lg:normal-case"
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 lg:right-4 -translate-y-1/2" />
      </span>
    </label>
  );
}
