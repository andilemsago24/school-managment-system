"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { StudentFormState, StudentFormValues } from "../types";

type StudentAction = (
  state: StudentFormState,
  formData: FormData,
) => Promise<StudentFormState>;

type StudentFormProps = {
  action: StudentAction;
  student?: StudentFormValues;
};

export function StudentForm({ action, student }: StudentFormProps) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form action={formAction} className="form-card">
      {state.error && (
        <p className="form-error" role="alert">
          {state.error}
        </p>
      )}

      <label>
        First name
        <input
          name="firstName"
          required
          maxLength={80}
          autoComplete="given-name"
          defaultValue={student?.firstName ?? ""}
        />
      </label>

      <label>
        Last name
        <input
          name="lastName"
          required
          maxLength={80}
          autoComplete="family-name"
          defaultValue={student?.lastName ?? ""}
        />
      </label>

      <label>
        Email
        <input
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          defaultValue={student?.email ?? ""}
        />
      </label>

      <label>
        Course <span className="muted">(optional)</span>
        <input
          name="course"
          maxLength={30}
          defaultValue={student?.course ?? ""}
        />
      </label>

      <div className="form-actions">
        <button className="button" type="submit" disabled={pending}>
          {pending ? "Saving..." : student ? "Save changes" : "Create student"}
        </button>
        <Link className="button button-secondary" href="/students">
          Cancel
        </Link>
      </div>
    </form>
  );
}
