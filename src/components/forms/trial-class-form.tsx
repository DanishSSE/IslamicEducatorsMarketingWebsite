import { PhoneField, TextField } from "@/components/forms/form-field";
import { NotConnectedNote } from "@/components/forms/not-connected-note";
import { SubmitButton } from "@/components/forms/submit-button";
import { formMessages } from "@/constants/messages/forms";

const NOTE_ID = "trial-form-note";

export function TrialClassForm({ courseTitle }: { courseTitle: string }) {
  const { fields, trial } = formMessages;

  return (
    <form
      aria-label={trial.formName(courseTitle)}
      className="flex flex-col gap-6 border border-border bg-card p-5 shadow-soft sm:p-8"
    >
      <NotConnectedNote id={NOTE_ID} />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id="trial-name"
          name="name"
          autoComplete="name"
          text={fields.name}
        />
        <PhoneField
          id="trial-whatsapp"
          name="whatsapp"
          text={fields.whatsapp}
        />
        <TextField
          id="trial-country"
          name="country"
          autoComplete="country-name"
          text={fields.country}
        />
        <TextField
          id="trial-time"
          name="preferredTime"
          text={fields.preferredTime}
        />
      </div>
      <div>
        <SubmitButton noteId={NOTE_ID}>{trial.submitAction}</SubmitButton>
      </div>
    </form>
  );
}
