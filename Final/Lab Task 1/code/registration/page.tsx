import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function RegistrationHome() {
  return (
    <>
      <h1>Welcome, {student.name}</h1>

      <section className="card">
        <h2>Student info</h2>
        <p><b>Name:</b> {student.name}</p>
        <p><b>ID:</b> {student.id}</p>
        <p>
          <b>Completed courses:</b>{" "}
          {student.completed.map((c) => (
            <span key={c} className="chip">{c}</span>
          ))}
        </p>
      </section>

      <section className="card">
        <h2>Registration rules</h2>
        <ol className="rules">
          <li><b>No duplicate:</b> you cannot take a course you already registered.</li>
          <li><b>Prerequisite:</b> every prerequisite must be in your completed courses.</li>
          <li><b>Seat limit:</b> a course must have fewer than {MAX_SEATS} students.</li>
          <li><b>Credit limit:</b> total registered credits must stay at {MAX_CREDITS} or less.</li>
        </ol>
      </section>

      <Link href="/registration/register" className="btn btn-primary">
        Start registration
      </Link>
    </>
  );
}
