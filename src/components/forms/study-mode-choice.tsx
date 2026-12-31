import { Globe2, School } from "lucide-react";
import { formMessages } from "@/constants/messages/forms";

export type StudyMode = "campus" | "online";

const { modeTitle, modes } = formMessages.admissions;

const CHOICES = [
  { value: "campus", icon: School, text: modes.campus },
  { value: "online", icon: Globe2, text: modes.online },
] as const;

type StudyModeChoiceProps = {
  value: StudyMode;
  onChange: (mode: StudyMode) => void;
};

/** On Campus or Online: two radio buttons that look like cards. */
export function StudyModeChoice({ value, onChange }: StudyModeChoiceProps) {
  return (
    <fieldset>
      <legend className="font-serif text-2xl leading-tight tracking-[-0.03em]">
        {modeTitle}
      </legend>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {CHOICES.map(({ value: mode, icon: Icon, text }) => (
          <label
            key={mode}
            className="relative flex min-h-20 flex-col items-start justify-center gap-2 border border-border bg-background p-4 outline-offset-3 outline-ring transition-colors hover:bg-surface has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:outline-2 sm:flex-row sm:items-center sm:justify-start sm:gap-3"
          >
            <input
              type="radio"
              name="studyMode"
              value={mode}
              checked={value === mode}
              onChange={() => onChange(mode)}
              className="absolute inset-0 cursor-pointer opacity-0"
            />
            <Icon aria-hidden="true" className="size-4 shrink-0" />
            <span className="flex flex-col gap-0.5">
              <span className="text-[17px] leading-6 font-bold">
                {text.title}
              </span>
              <span className="text-[14px] leading-5 opacity-80">
                {text.note}
              </span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
