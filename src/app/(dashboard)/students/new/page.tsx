import { StudentForm } from "@/features/students/components/student-form";
import { createStudent } from "@/features/students/actions";

export default function NewStudentPage() {
  return (
    <section className="narrow-section">
      <p className="eyebrow">Student records</p>
      <h1>Add student</h1>
      <p className="muted">Enter the student details below.</p>
      <StudentForm action={createStudent} />
    </section>
  );
}
