"use client";

import { useActionState } from "react";
import type { StudentFormState } from "../types";

type DeleteStudentAction = (
  state: StudentFormState,
  formData: FormData,
) => Promise<StudentFormState>;

export function DeleteStudentForm({ action }: { action: DeleteStudentAction }) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    <form action={formAction}>
      {state.error && (
        <p className="form-error table-error" role="alert">
          {state.error}
        </p>
      )}
      <button className="button button-danger" type="submit" disabled={pending}>
        {pending ? "Deleting..." : "Delete"}
      </button>
    </form>
  );
}
