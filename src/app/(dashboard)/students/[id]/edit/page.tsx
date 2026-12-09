import { notFound } from "next/navigation";
import { StudentForm } from "@/features/students/components/student-form";
import { updateStudent } from "@/features/students/actions";
import { prisma } from "@/lib/db/prisma";

export const dynamic = "force-dynamic";

export default async function EditStudentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const student = await prisma.student.findUnique({ where: { id } });

  if (!student) notFound();

  return (
    <section className="narrow-section">
      <p className="eyebrow">Student record</p>
      <h1>
        {student.firstName} {student.lastName}
      </h1>
      <p className="muted">Review the saved information and update it below.</p>

      <div className="student-details">
        <h2>Student information</h2>
        <table>
          <thead>
            <tr>
              <th>Field</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">First name</th>
              <td>{student.firstName}</td>
            </tr>
            <tr>
              <th scope="row">Last name</th>
              <td>{student.lastName}</td>
            </tr>
            <tr>
              <th scope="row">Email</th>
              <td>{student.email}</td>
            </tr>
            <tr>
              <th scope="row">Course</th>
              <td>{student.course || "Not set"}</td>
            </tr>
            <tr>
              <th scope="row">Student ID</th>
              <td>{student.id}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="form-heading">Update student details</h2>
      <StudentForm
        action={updateStudent.bind(null, student.id)}
        student={{
          id: student.id,
          firstName: student.firstName,
          lastName: student.lastName,
          email: student.email,
          course: student.course,
        }}
      />
    </section>
  );
}
