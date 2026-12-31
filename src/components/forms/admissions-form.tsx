"use client";

import { useState } from "react";
import {
  PhoneField,
  SelectField,
  TextField,
} from "@/components/forms/form-field";
import { NotConnectedNote } from "@/components/forms/not-connected-note";
import {
  StudyModeChoice,
  type StudyMode,
} from "@/components/forms/study-mode-choice";
import { SubmitButton } from "@/components/forms/submit-button";
import { COURSES } from "@/constants/courses";
import { CLASS_OPTIONS, formMessages } from "@/constants/messages/forms";

const NOTE_ID = "admissions-form-note";
const COURSE_OPTIONS = COURSES.map((course) => course.title);

const { admissions, fields } = formMessages;

function CampusFields() {
  return (
    <>
      <TextField
        id="campus-child-name"
        name="childName"
        autoComplete="off"
        text={fields.childName}
      />
      <SelectField
        id="campus-class"
        name="schoolClass"
        text={fields.schoolClass}
        options={CLASS_OPTIONS}
      />
      <TextField
        id="campus-parent-name"
        name="parentName"
        autoComplete="name"
        text={fields.parentName}
      />
      <PhoneField id="campus-phone" name="phone" text={fields.phone} />
    </>
  );
}

function OnlineFields() {
  return (
    <>
      <TextField
        id="online-student-name"
        name="studentName"
        autoComplete="off"
        text={fields.studentName}
      />
      <SelectField
        id="online-course"
        name="course"
        text={fields.course}
        options={COURSE_OPTIONS}
      />
      <TextField
        id="online-country"
        name="country"
        autoComplete="country-name"
        text={fields.country}
      />
      <PhoneField id="online-whatsapp" name="whatsapp" text={fields.whatsapp} />
    </>
  );
}

export function AdmissionsForm() {
  const [mode, setMode] = useState<StudyMode>("campus");

  return (
    <form
      aria-label={admissions.formName}
      className="flex flex-col gap-7 border border-border bg-card p-5 shadow-soft sm:p-8 lg:p-10"
    >
      <NotConnectedNote id={NOTE_ID} />
      <StudyModeChoice value={mode} onChange={setMode} />
      <div className="grid gap-5 border-t border-border pt-7 sm:grid-cols-2">
        {mode === "campus" ? <CampusFields /> : <OnlineFields />}
      </div>
      <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-[17px] leading-7 text-muted-foreground">
          {admissions.hint}
        </p>
        <SubmitButton noteId={NOTE_ID}>{admissions.submitAction}</SubmitButton>
      </div>
    </form>
  );
}
