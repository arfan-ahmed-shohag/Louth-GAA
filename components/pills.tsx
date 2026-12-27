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
    <div role="group" aria-label={label} className="no-scrollbar -mx-8 mt-10 flex gap-2 overflow-x-auto px-8 py-1 lg:mx-0 lg:mt-7 lg:flex-wrap lg:gap-2.5 lg:overflow-visible lg:p-0">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={o.value === value}
          onClick={() => onChange(o.value)}
          className={`min-h-11 shrink-0 rounded-full border px-4 text-xs font-bold tracking-wide uppercase transition-colors lg:rounded-none lg:border-0 lg:px-5 lg:text-sm lg:tracking-normal lg:normal-case ${
            o.value === value ? "border-brand bg-brand text-white" : "border-white/50 text-white hover:bg-brand lg:bg-white lg:text-ink lg:hover:text-white"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
