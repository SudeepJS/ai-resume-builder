import { useState } from "react";
import API from "../api/axios.js";

export default function Skills() {
  const [skills, setSkills] = useState([]);
  const [input, setInput] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const addSkill = () => {
    if (input.trim() && !skills.includes(input.trim())) setSkills([...skills, input.trim()]);
    setInput("");
  };

  const getSuggestions = async () => {
    const domain = prompt("Enter your job domain (e.g. Frontend Developer, Data Analyst)");
    if (!domain) return;
    const { data } = await API.post("/ai/suggest-skills", { domain });
    setSuggestions(data.suggestions.split(/\n|,|-/).filter(Boolean));
  };

  return (
    <div className="max-w-lg mx-auto bg-white shadow p-6 rounded mt-10">
      <h2 className="text-2xl font-bold mb-4 text-blue-600">Skills</h2>
      <div className="flex space-x-2">
        <input value={input} onChange={(e) => setInput(e.target.value)} className="border p-2 flex-1 rounded" placeholder="Add a skill" />
        <button onClick={addSkill} className="bg-blue-600 text-white px-3 rounded">Add</button>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {skills.map((s) => (
          <span key={s} className="bg-blue-100 text-blue-700 px-2 py-1 rounded">{s}</span>
        ))}
      </div>
      <button onClick={getSuggestions} className="mt-4 bg-green-600 text-white px-4 py-2 rounded">
        Get AI Skill Suggestions
      </button>
      {suggestions.length > 0 && (
        <div className="mt-4">
          <h4 className="font-semibold">AI Suggestions:</h4>
          <ul className="list-disc ml-6">
            {suggestions.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
}
