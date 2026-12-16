import { fieldClass, fieldLabel } from "@/components/ui/classes";

type InputProps = {
  id: string;
  label: string;
  type?: "text" | "email" | "tel" | "date";
  placeholder?: string;
  required?: boolean;
};

export const TextField = ({ id, label, type = "text", placeholder, required = true }: InputProps) => (
  <div className="min-w-0">
    <label htmlFor={id} className={fieldLabel}>
      {label}
    </label>
    <input id={id} name={id} type={type} placeholder={placeholder} required={required} className={`${fieldClass} max-w-full`} />
  </div>
);

type SelectProps = {
  id: string;
  label: string;
  options: string[];
};

export const SelectField = ({ id, label, options }: SelectProps) => (
  <div className="min-w-0">
    <label htmlFor={id} className={fieldLabel}>
      {label}
    </label>
    <select id={id} name={id} className={`${fieldClass} max-w-full truncate`} defaultValue={options[0] ?? ""}>
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  </div>
);

type TextareaProps = {
  id: string;
  label: string;
  placeholder?: string;
  rows?: number;
};

export const TextareaField = ({ id, label, placeholder, rows = 4 }: TextareaProps) => (
  <div className="min-w-0">
    <label htmlFor={id} className={fieldLabel}>
      {label}
    </label>
    <textarea id={id} name={id} rows={rows} placeholder={placeholder} className={`${fieldClass} max-w-full`} />
  </div>
);
