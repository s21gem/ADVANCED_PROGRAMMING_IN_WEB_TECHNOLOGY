import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

export default function CoursesPage() {
  return (
    <>
      <h1>Offered courses</h1>
      <table className="reg-table">
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Credits</th>
            <th>Prerequisite</th>
            <th>Seats</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {initialCourses.map((c) => (
            <tr key={c.code}>
              <td>
                <Link href={`/registration/courses/${c.code.replace(" ", "-")}`} className="code-link">
                  {c.code}
                </Link>
              </td>
              <td>{c.name}</td>
              <td>{c.credits}</td>
              <td>{c.prereq.length === 0 ? "None" : c.prereq.join(", ")}</td>
              <td>{c.enrolled} / {MAX_SEATS}</td>
              <td>
                {c.enrolled >= MAX_SEATS ? (
                  <span className="badge badge-full">FULL</span>
                ) : (
                  <span className="badge">{MAX_SEATS - c.enrolled} seats left</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
