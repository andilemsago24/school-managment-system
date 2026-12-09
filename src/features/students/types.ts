export type StudentFormState = {
  error?: string;
};

export type StudentFormValues = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  course: string | null;
};
