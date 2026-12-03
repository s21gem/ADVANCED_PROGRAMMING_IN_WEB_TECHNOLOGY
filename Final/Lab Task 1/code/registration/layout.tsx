import Link from "next/link";
import "./registration.css";

export default function RegistrationLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="reg">
      <nav className="reg-nav">
        <span className="reg-brand">AIUB Course Registration</span>
        <div className="reg-links">
          <Link href="/registration">Home</Link>
          <Link href="/registration/courses">Courses</Link>
          <Link href="/registration/courses/CSC-2106">Course Detail</Link>
          <Link href="/registration/register">Register</Link>
        </div>
      </nav>
      <main className="reg-main">{children}</main>
    </div>
  );
}
