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
    orderBy: { createdAt: "desc" },
  });
  const courseCount = new Set(
    students.map((student) => student.course).filter(Boolean),
  ).size;
  const missingCourseCount = students.filter((student) => !student.course).length;

  return (
    <section className="dashboard-page">
      <header className="page-heading">
        <div className="heading-copy">
          <p className="eyebrow">School overview</p>
          <h1>Student dashboard</h1>
          <p className="muted">A clear view of your school community.</p>
        </div>
        <Link className="button" href="/students/new">
          <span aria-hidden="true">+</span>
          Add a student
        </Link>
      </header>

      <div className="stats-grid">
        <article className="stat-card">
          <span className="stat-icon stat-icon-green" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M16 20v-1.6a3.4 3.4 0 0 0-3.4-3.4H7.4A3.4 3.4 0 0 0 4 18.4V20" />
              <circle cx="10" cy="7.5" r="3.5" />
              <path d="M16 4.3a3.5 3.5 0 0 1 0 6.7m2 3.2a3.4 3.4 0 0 1 2 3.1V20" />
            </svg>
          </span>
          <div>
            <p className="stat-label">Total students</p>
            <p className="stat-value">{students.length}</p>
            <p className="stat-detail">In your school records</p>
          </div>
        </article>
        <article className="stat-card">
          <span className="stat-icon stat-icon-blue" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="m3.5 8 8.5 5.5L20.5 8M5.5 5h13A2.5 2.5 0 0 1 21 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5v-9A2.5 2.5 0 0 1 5.5 5Z" />
            </svg>
          </span>
          <div>
            <p className="stat-label">Courses represented</p>
            <p className="stat-value">{courseCount}</p>
            <p className="stat-detail">Across student profiles</p>
          </div>
        </article>
        <article className="stat-card">
          <span className="stat-icon stat-icon-amber" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="8.5" />
              <path d="M12 7v5l3.2 2" />
            </svg>
          </span>
          <div>
            <p className="stat-label">Course to assign</p>
            <p className="stat-value">{missingCourseCount}</p>
            <p className="stat-detail">Profiles without a course</p>
          </div>
        </article>
      </div>

      {students.length === 0 ? (
        <section className="records-card">
          <div className="records-heading">
            <div>
              <h2>Student records</h2>
              <p>Your student list will appear here.</p>
            </div>
          </div>
          <div className="empty-state">
            <span className="empty-icon" aria-hidden="true">＋</span>
            <h3>No students yet</h3>
            <p>Add your first student to start building your school directory.</p>
            <Link className="button" href="/students/new">
              Add your first student
            </Link>
          </div>
        </section>
      ) : (
        <section className="records-card">
          <div className="records-heading">
            <div>
              <h2>Student records</h2>
              <p>Recently added members of your school community.</p>
            </div>
            <span className="record-count">{students.length} total</span>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Email address</th>
                  <th>Course</th>
                  <th className="actions-heading">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student: StudentRow) => (
                  <tr key={student.id}>
                    <td>
                      <div className="student-cell">
                        <span className="student-avatar" aria-hidden="true">
                          {student.firstName.charAt(0)}{student.lastName.charAt(0)}
                        </span>
                        <span className="student-name">
                          {student.firstName} {student.lastName}
                        </span>
                      </div>
                    </td>
                    <td className="email-cell">{student.email}</td>
                    <td>
                      {student.course ? (
                        <span className="course-tag">{student.course}</span>
                      ) : (
                        <span className="course-empty">Not assigned</span>
                      )}
                    </td>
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
        </section>
      )}
    </section>
  );
}
