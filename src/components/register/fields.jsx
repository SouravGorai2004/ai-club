import { Check } from "lucide-react";

export const fid = (path) => `f-${path.replace(/\./g, "-")}`;

export function Field({ label, path, error, hint, optional, count, max, children }) {
  const id = fid(path);
  return (
    <div className={`field ${error ? "has-error" : ""}`}>
      <div className="field__top">
        <label htmlFor={id} className="field__label">
          {label}
          {optional && <span className="field__opt mono">optional</span>}
        </label>
        {max ? <span className={`field__count mono ${count > max ? "is-over" : ""}`}>{count}/{max}</span> : null}
      </div>
      {children}
      {error ? (
        <p className="field__error" id={`${id}-err`} role="alert">{error}</p>
      ) : hint ? (
        <p className="field__hint" id={`${id}-hint`}>{hint}</p>
      ) : null}
    </div>
  );
}

const describe = (path, error, hint) => (error ? `${fid(path)}-err` : hint ? `${fid(path)}-hint` : undefined);

export function TextInput({ label, path, value, onChange, onBlur, error, hint, optional, ...rest }) {
  return (
    <Field label={label} path={path} error={error} hint={hint} optional={optional}>
      <input id={fid(path)} className="input" value={value} onChange={(e) => onChange(e.target.value)} onBlur={onBlur} aria-invalid={!!error} aria-describedby={describe(path, error, hint)} {...rest} />
    </Field>
  );
}

export function TextArea({ label, path, value, onChange, onBlur, error, hint, optional, max, rows = 4, ...rest }) {
  return (
    <Field label={label} path={path} error={error} hint={hint} optional={optional} count={value.length} max={max}>
      <textarea id={fid(path)} className="input input--area" rows={rows} value={value} onChange={(e) => onChange(e.target.value)} onBlur={onBlur} aria-invalid={!!error} aria-describedby={describe(path, error, hint)} {...rest} />
    </Field>
  );
}

export function SelectInput({ label, path, value, onChange, onBlur, error, options, placeholder = "Select…" }) {
  return (
    <Field label={label} path={path} error={error}>
      <select id={fid(path)} className="input input--select" value={value} onChange={(e) => onChange(e.target.value)} onBlur={onBlur} aria-invalid={!!error} aria-describedby={describe(path, error)}>
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </Field>
  );
}

/** Multi-select chips (toggle buttons). */
export function ChipSelect({ label, path, options, value, onChange, error, hint }) {
  const toggle = (o) => onChange(value.includes(o) ? value.filter((v) => v !== o) : [...value, o]);
  return (
    <div className={`field ${error ? "has-error" : ""}`} role="group" aria-labelledby={`${fid(path)}-lab`}>
      <div className="field__top">
        <span className="field__label" id={`${fid(path)}-lab`}>{label}</span>
        <span className="field__count mono">{value.length} selected</span>
      </div>
      <div className="chips" id={fid(path)} tabIndex={-1}>
        {options.map((o) => {
          const on = value.includes(o);
          return (
            <button key={o} type="button" className={`chip ${on ? "is-on" : ""}`} aria-pressed={on} onClick={() => toggle(o)}>
              {on && <Check size={14} aria-hidden />} {o}
            </button>
          );
        })}
      </div>
      {error ? <p className="field__error" role="alert">{error}</p> : hint ? <p className="field__hint">{hint}</p> : null}
    </div>
  );
}

export function CheckRow({ path, checked, onChange, error, children }) {
  return (
    <label className={`checkrow ${checked ? "is-on" : ""} ${error ? "has-error" : ""}`} htmlFor={fid(path)}>
      <input id={fid(path)} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} aria-invalid={!!error} />
      <span className="checkrow__box" aria-hidden>{checked && <Check size={16} />}</span>
      <span className="checkrow__text">{children}</span>
    </label>
  );
}
