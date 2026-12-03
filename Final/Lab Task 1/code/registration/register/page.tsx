"use client";

import { useState } from "react";
import { initialCourses, student, MAX_CREDITS, MAX_SEATS, type Course } from "../data";

type Message = { text: string; type: "success" | "error" } | null;

type CourseRowProps = {
  course: Course;
  onTake: (code: string) => void;
};

function CourseRow({ course, onTake }: CourseRowProps) {
  const isFull = course.enrolled >= MAX_SEATS;
  return (
    <tr>
      <td>{course.code}</td>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>{course.prereq.length === 0 ? "None" : course.prereq.join(", ")}</td>
      <td>{course.enrolled} / {MAX_SEATS}</td>
      <td>
        {isFull ? (
          <span className="badge badge-full">FULL</span>
        ) : (
          <span className="badge">{MAX_SEATS - course.enrolled} seats left</span>
        )}
      </td>
      <td>
        <button className="btn btn-primary" onClick={() => onTake(course.code)}>
          Take
        </button>
      </td>
    </tr>
  );
}

type RegisteredListProps = {
  registered: Course[];
  totalCredits: number;
  onDrop: (code: string) => void;
};

function RegisteredList({ registered, totalCredits, onDrop }: RegisteredListProps) {
  return (
    <section className="card">
      <h2>Registered courses</h2>
      {registered.length === 0 ? (
        <p className="muted">No courses registered yet.</p>
      ) : (
        <ul className="reg-list">
          {registered.map((c) => (
            <li key={c.code}>
              <span>
                <b>{c.code}</b> {c.name} ({c.credits} cr)
              </span>
              <button className="btn btn-danger" onClick={() => onDrop(c.code)}>
                Drop
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="total">
        Total credits: {totalCredits} / {MAX_CREDITS}
      </p>
    </section>
  );
}

function MessageArea({ message }: { message: Message }) {
  if (!message) return <p className="msg msg-empty">Click Take to register a course.</p>;
  return (
    <p className={message.type === "success" ? "msg msg-success" : "msg msg-error"}>
      {message.text}
    </p>
  );
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message>(null);

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  function handleTake(code: string) {
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    // Rule 1: No duplicate
    if (registered.some((c) => c.code === code)) {
      setMessage({ text: `You have already taken ${code}.`, type: "error" });
      return;
    }

    // Rule 2: Prerequisite
    if (!course.prereq.every((p) => student.completed.includes(p))) {
      const missing = course.prereq.find((p) => !student.completed.includes(p));
      setMessage({
        text: `Cannot take ${code}. Prerequisite not completed: ${missing}.`,
        type: "error",
      });
      return;
    }

    // Rule 3: Seat limit
    if (course.enrolled >= MAX_SEATS) {
      setMessage({ text: `${code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`, type: "error" });
      return;
    }

    // Rule 4: Credit limit
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
        type: "error",
      });
      return;
    }

    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled + 1 } : c)));
    setRegistered([...registered, course]);
    setMessage({ text: `${code} registered successfully.`, type: "success" });
  }

  function handleDrop(code: string) {
    setRegistered(registered.filter((c) => c.code !== code));
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c)));
    setMessage({ text: `${code} dropped.`, type: "success" });
  }

  return (
    <>
      <h1>Register courses</h1>
      <p className="muted">
        {student.name} ({student.id}) - Completed: {student.completed.join(", ")}
      </p>

      <MessageArea message={message} />

      <div className="reg-grid">
        <table className="reg-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Credits</th>
              <th>Prerequisite</th>
              <th>Seats</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <CourseRow key={c.code} course={c} onTake={handleTake} />
            ))}
          </tbody>
        </table>

        <RegisteredList registered={registered} totalCredits={totalCredits} onDrop={handleDrop} />
      </div>
    </>
  );
}
