'use client';
import { useEffect, useState } from 'react';

export default function Jobs() {
  const [jobs, setJobs] = useState<any[]>([]);

  const loadJobs = async () => {
    const res = await fetch("http://localhost:5000/api/jobs", { cache: "no-store" });
    const data = await res.json();
    setJobs(data);
  };

  useEffect(() => { loadJobs(); }, []);

  return (
    <main className="min-h-screen bg-gray-900 p-10 text-white">
      <h1 className="text-3xl font-bold mb-10 text-center text-yellow-400">
        Latest Job Updates
      </h1>

      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {jobs.map(job => (
          <div key={job._id} className="bg-gray-800 p-6 rounded-xl shadow">
            <h2 className="text-xl font-semibold">{job.title}</h2>
            <p className="text-gray-400">{job.company} – {job.location}</p>
            <p className="mt-2 text-sm">{job.description || "No description provided."}</p>
            <a href={job.applyLink} target="_blank" className="inline-block mt-3 text-blue-400">
              Apply Now →
            </a>
          </div>
        ))}
      </div>
    </main>
  );
}
