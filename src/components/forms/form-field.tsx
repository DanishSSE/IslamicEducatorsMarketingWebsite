import type { ComponentProps } from "react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

type FieldText = { label: string; placeholder: string };

const LABEL_CLASS = "text-[15px] leading-snug font-bold";

type TextFieldProps = ComponentProps<"input"> & {
  id: string;
  name: string;
  text: FieldText;
};

export function TextField({ text, id, ...props }: TextFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className={LABEL_CLASS}>
        {text.label}
      </label>
      <Input id={id} placeholder={text.placeholder} {...props} />
    </div>
  );
}

/** A phone or WhatsApp number: phones show their number keys for it. */
export function PhoneField(props: TextFieldProps) {
  return (
    <TextField type="tel" inputMode="tel" autoComplete="tel" {...props} />
  );
}

type SelectFieldProps = {
  id: string;
  name: string;
  text: FieldText;
  options: readonly string[];
};

export function SelectField({ id, name, text, options }: SelectFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className={LABEL_CLASS}>
        {text.label}
      </label>
      <Select
        id={id}
        name={name}
        placeholder={text.placeholder}
        options={options}
      />
    </div>
  );
}
