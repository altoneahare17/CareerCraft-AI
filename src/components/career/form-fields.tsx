import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "className"> & {
  label: string;
  hint?: string;
};

export function TextField({ label, hint, id, name, required, ...props }: TextFieldProps) {
  const fieldId = id ?? name;

  return (
    <div className="field">
      <label className="field-label" htmlFor={fieldId}>
        <span>{label}</span><span className="field-meta">{required ? "Required" : "Optional"}</span>
      </label>
      <input id={fieldId} name={name} required={required} className="field-control" {...props} />
      {hint && <p className="field-hint">{hint}</p>}
    </div>
  );
}

type TextAreaFieldProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "className"> & {
  label: string;
  hint?: string;
};

export function TextAreaField({ label, hint, id, name, required, rows = 4, ...props }: TextAreaFieldProps) {
  const fieldId = id ?? name;

  return (
    <div className="field">
      <label className="field-label" htmlFor={fieldId}>
        <span>{label}</span><span className="field-meta">{required ? "Required" : "Optional"}</span>
      </label>
      <textarea id={fieldId} name={name} required={required} rows={rows} className="field-control field-textarea" {...props} />
      {hint && <p className="field-hint">{hint}</p>}
    </div>
  );
}

type SelectFieldProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  children: ReactNode;
};

export function SelectField({ label, id, name, children, ...props }: SelectFieldProps) {
  const fieldId = id ?? name;

  return (
    <div className="field">
      <label className="field-label" htmlFor={fieldId}>
        <span>{label}</span><span className="field-meta">Choose one</span>
      </label>
      <select id={fieldId} name={name} className="field-control field-select" {...props}>
        {children}
      </select>
    </div>
  );
}