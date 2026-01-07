'use client';
import { useState } from "react";

export default function Admin() {
  const [form, setForm] = useState({
    title: '',
    company: '',
    location: '',
    description: '',
    applyLink: ''
  });

  const submit = async () => {
    const res = await fetch("http://localhost:5000/api/jobs", {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });

    if (!res.ok) {
      alert("Failed to publish job");
      return;
    }

    alert("Job published successfully");
    setForm({ title:'', company:'', location:'', description:'', applyLink:'' });
  };

  return (
    <main className="p-10 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Publish New Job</h1>

      <input className="w-full border p-2 mb-3" placeholder="Job Title"
        value={form.title} onChange={e=>setForm({...form,title:e.target.value})} />

      <input className="w-full border p-2 mb-3" placeholder="Company"
        value={form.company} onChange={e=>setForm({...form,company:e.target.value})} />

      <input className="w-full border p-2 mb-3" placeholder="Location"
        value={form.location} onChange={e=>setForm({...form,location:e.target.value})} />

      <textarea className="w-full border p-2 mb-3" placeholder="Job Description"
        value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />

      <input className="w-full border p-2 mb-4" placeholder="Apply Link"
        value={form.applyLink} onChange={e=>setForm({...form,applyLink:e.target.value})} />

      <button onClick={submit} className="bg-blue-600 text-white px-4 py-2 rounded">
        Publish Job
      </button>
    </main>
  );
}
