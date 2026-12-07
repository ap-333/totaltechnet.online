import type { InputHTMLAttributes, ReactNode } from "react";

const base =
  "mt-1.5 w-full rounded-lg border border-line bg-bg px-3.5 py-3 text-base text-ink placeholder:text-mute/60 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/40";

export function Field({ label, id, hint, required, ...rest }: { label: string; id: string; hint?: string; required?: boolean } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label} {required ? <span className="text-brand-hi" aria-hidden="true">*</span> : <span className="font-normal text-mute">(optional)</span>}
      </label>
      <input id={id} name={id} required={required} aria-describedby={hint ? `${id}-hint` : undefined} className={base} {...rest} />
      {hint && <p id={`${id}-hint`} className="mt-1 text-xs text-mute">{hint}</p>}
    </div>
  );
}

export function SelectField({ label, id, children, required }: { label: string; id: string; children: ReactNode; required?: boolean }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label} {required ? <span className="text-brand-hi" aria-hidden="true">*</span> : <span className="font-normal text-mute">(optional)</span>}
      </label>
      <select id={id} name={id} required={required} className={base}>{children}</select>
    </div>
  );
}

export function TextArea({ label, id, rows = 5 }: { label: string; id: string; rows?: number }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-ink">{label} <span className="font-normal text-mute">(optional)</span></label>
      <textarea id={id} name={id} rows={rows} maxLength={2000} className={base} />
    </div>
  );
}

export function HoneypotField() {
  return (
    <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
      <label>Leave this field empty<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
    </div>
  );
}
