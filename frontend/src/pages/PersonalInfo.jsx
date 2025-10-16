import { useState } from "react";
import API from "../api/axios.js";

export default function PersonalInfo() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", careerObjective: "" });
  const [score, setScore] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post("/resume", { personalInfo: form });
      setScore(data.aiScore);
      alert("Resume info saved successfully!");
    } catch (err) {
      alert("Error saving: " + err.message);
    }
  };

  return (
    <div className="max-w-lg mx-auto bg-white shadow p-6 rounded mt-10">
      <h2 className="text-2xl font-bold mb-4 text-blue-600">Personal Information</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input name="name" value={form.name} onChange={handleChange} placeholder="Full Name" className="w-full border p-2 rounded" />
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" className="w-full border p-2 rounded" />
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number" className="w-full border p-2 rounded" />
        <textarea name="careerObjective" value={form.careerObjective} onChange={handleChange} placeholder="Career Objective" className="w-full border p-2 rounded" />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Save</button>
      </form>
      {score && <p className="mt-4 text-green-600 font-semibold">AI Resume Score: {score}</p>}
    </div>
  );
}
