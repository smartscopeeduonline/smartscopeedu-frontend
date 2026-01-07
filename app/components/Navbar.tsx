import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between">
      <h1 className="font-bold text-lg">SmartScopeEdu</h1>
      <div className="space-x-4">
        <Link href="/">Home</Link>
        <Link href="/jobs">Jobs</Link>
        <Link href="/internships">Internships</Link>
        <Link href="/resources">Notes</Link>
      </div>
    </nav>
  );
}