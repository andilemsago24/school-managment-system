"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db/prisma";
import type { StudentFormState } from "./types";

type StudentInput = {
  firstName: string;
  lastName: string;
  email: string;
  course: string | null;
};

function isFormError(
  value: StudentInput | StudentFormState,
): value is StudentFormState {
  return "error" in value && typeof value.error === "string";
}

function readStudent(formData: FormData): StudentInput | StudentFormState {
  const firstName = String(formData.get("firstName") ?? "").trim();
  const lastName = String(formData.get("lastName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const course = String(formData.get("course") ?? "").trim();

  if (!firstName || !lastName || !email) {
    return { error: "First name, last name, and email are required." };
  }
  if (firstName.length > 80 || lastName.length > 80) {
    return { error: "Names must be 80 characters or fewer." };
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Enter a valid email address." };
  }
  if (course.length > 30) {
    return { error: "Course must be 30 characters or fewer." };
  }

  return { firstName, lastName, email, course: course || null };
}

function hasPrismaCode(error: unknown): error is Error & { code: string } {
  return (
    error instanceof Error &&
    "code" in error &&
    typeof error.code === "string"
  );
}

function databaseError(error: unknown, operation: string): StudentFormState {
  if (hasPrismaCode(error)) {
    if (error.code === "P2002") {
      return { error: "A student with that email address already exists." };
    }
    if (error.code === "P2025") {
      return { error: "That student could not be found. Refresh the page and try again." };
    }
  }

  console.error(`Student ${operation} failed:`, error);
  return {
    error: `Unable to ${operation} the student. Check that PostgreSQL is running and try again.`,
  };
}

export async function createStudent(
  _previousState: StudentFormState,
  formData: FormData,
): Promise<StudentFormState> {
  const input = readStudent(formData);
  if (isFormError(input)) return input;

  try {
    await prisma.student.create({ data: input });
  } catch (error) {
    return databaseError(error, "creation");
  }

  revalidatePath("/students");
  redirect("/students");
}

export async function updateStudent(
  studentId: string,
  _previousState: StudentFormState,
  formData: FormData,
): Promise<StudentFormState> {
  const input = readStudent(formData);
  if (isFormError(input)) return input;

  try {
    await prisma.student.update({ where: { id: studentId }, data: input });
  } catch (error) {
    return databaseError(error, "update");
  }

  revalidatePath("/students");
  redirect("/students");
}

export async function deleteStudent(
  studentId: string,
  _previousState: StudentFormState,
  _formData: FormData,
): Promise<StudentFormState> {
  try {
    await prisma.student.delete({ where: { id: studentId } });
  } catch (error) {
    return databaseError(error, "deletion");
  }

  revalidatePath("/students");
  redirect("/students");
}
