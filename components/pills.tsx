/** Filter buttons that sit under a page title. */
export function Pills<T extends string>({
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
    <div role="group" aria-label={label} className="mt-7 flex flex-wrap gap-2.5">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={o.value === value}
          onClick={() => onChange(o.value)}
          className={`min-h-11 px-5 text-sm font-bold transition-colors ${
            o.value === value ? "bg-brand text-white" : "bg-white text-ink hover:bg-brand hover:text-white"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
