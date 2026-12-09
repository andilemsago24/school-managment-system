import Link from "next/link";
import { DeleteStudentForm } from "@/features/students/components/delete-student-form";
import { deleteStudent } from "@/features/students/actions";
import { prisma } from "@/lib/db/prisma";

export const dynamic = "force-dynamic";

type StudentRow = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  course: string | null;
};

export default async function StudentsPage() {
  const students = await prisma.student.findMany({
    orderBy: [{ lastName: "asc" }, { firstName: "asc" }],
  });

  return (
    <section>
      <div className="page-heading">
        <div>
          <p className="eyebrow">School records</p>
          <h1>Students</h1>
          <p className="muted">Record</p>
        </div>
        <Link className="button" href="/students/new">
          Add student
        </Link>
      </div>

      {students.length === 0 ? (
        <div className="empty-state">
          <h2>No students yet</h2>
          <p>Add a student to start managing your school records.</p>
          <Link className="button" href="/students/new">
            Create first student
          </Link>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Course</th>
                <th className="actions-heading">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student: StudentRow) => (
                <tr key={student.id}>
                  <td className="student-name">
                    {student.firstName} {student.lastName}
                  </td>
                  <td>{student.email}</td>
                  <td>{student.course || "—"}</td>
                  <td>
                    <div className="row-actions">
                      <Link
                        className="button button-small button-secondary"
                        href={`/students/${student.id}/edit`}
                      >
                        Edit
                      </Link>
                      <DeleteStudentForm
                        action={deleteStudent.bind(null, student.id)}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
