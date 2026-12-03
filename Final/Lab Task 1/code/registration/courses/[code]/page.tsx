import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

export const instant = false;

export function generateStaticParams() {
  return initialCourses.map((c) => ({ code: c.code.replace(" ", "-") }));
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);

  if (!course) {
    notFound();
  }

  const missing = course.prereq.find((p) => !student.completed.includes(p));
  const isFull = course.enrolled >= MAX_SEATS;

  return (
    <>
      <h1>
        {course.code}: {course.name}
      </h1>

      <section className="card">
        <p><b>Code:</b> {course.code}</p>
        <p><b>Name:</b> {course.name}</p>
        <p><b>Credits:</b> {course.credits}</p>
        <p><b>Prerequisite:</b> {course.prereq.length === 0 ? "None" : course.prereq.join(", ")}</p>
        <p>
          <b>Seats:</b> {course.enrolled} / {MAX_SEATS}{" "}
          {isFull ? (
            <span className="badge badge-full">FULL</span>
          ) : (
            <span className="badge">{MAX_SEATS - course.enrolled} seats left</span>
          )}
        </p>
      </section>

      <p className={missing ? "msg msg-error" : "msg msg-success"}>
        {missing ? `Not eligible: missing ${missing}` : "Eligible"}
      </p>

      <Link href="/registration/courses" className="btn">
        Back to courses
      </Link>
    </>
  );
}
