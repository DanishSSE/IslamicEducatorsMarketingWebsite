import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type SubmitButtonProps = { children: string; noteId: string };

/** Switched off until the forms are connected; the note says why. */
export function SubmitButton({ children, noteId }: SubmitButtonProps) {
  return (
    <Button
      type="submit"
      disabled
      aria-describedby={noteId}
      className="w-full sm:w-auto"
    >
      {children}
      <ArrowRight aria-hidden="true" />
    </Button>
  );
}
