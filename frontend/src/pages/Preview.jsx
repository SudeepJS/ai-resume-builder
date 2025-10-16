import { useState } from "react";
import API from "../api/axios";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Preview() {
  const [resume, setResume] = useState("");
  const [score, setScore] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!resume.trim()) {
      setError("Please paste your resume text first.");
      return;
    }
    setLoading(true);
    setError("");

    try {
      const { data } = await API.post("/ai/analyze", { text: resume });
      setScore(data);
    } catch (err) {
      setError("Error analyzing resume. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const chartData = {
    labels: ["ATS Match", "Keyword Density", "Readability", "Formatting"],
    datasets: [
      {
        label: "Resume Score",
        data: score
          ? [score.atsMatch, score.keywordDensity, score.readability, score.formatting]
          : [0, 0, 0, 0],
        backgroundColor: ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"],
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: true, text: "AI Resume Scoring Breakdown" },
    },
    scales: {
      y: { beginAtZero: true, max: 100 },
    },
  };

  return (
    <div className="max-w-4xl mx-auto p-10">
      <h2 className="text-3xl font-bold text-blue-600 mb-4">
        Resume Preview & AI Scoring
      </h2>

      <textarea
        value={resume}
        onChange={(e) => setResume(e.target.value)}
        placeholder="Paste your resume text here..."
        className="w-full border p-4 rounded h-64 resize-none"
      />

      {error && <p className="text-red-500 mt-2">{error}</p>}

      <button
        onClick={handleAnalyze}
        disabled={loading}
        className="mt-4 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
      >
        {loading ? "Analyzing..." : "Analyze Resume"}
      </button>

      {score && (
        <div className="mt-10">
          <Bar data={chartData} options={chartOptions} />
          <div className="mt-6 text-lg text-gray-700">
            <p>
              <strong>Overall Score:</strong>{" "}
              <span className="text-blue-600 font-semibold">
                {score.overall || 0}%
              </span>
            </p>
            <p className="mt-2">
              <strong>Suggestions:</strong> {score.suggestions || "None"}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
