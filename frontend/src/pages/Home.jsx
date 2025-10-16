import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="text-center mt-20">
      <h1 className="text-4xl font-bold mb-4 text-blue-600">AI-Powered Resume Builder</h1>
      <p className="text-gray-700 mb-8">
        Build, score, and enhance your resume using AI. Get smart suggestions, job matching, and ATS checks instantly.
      </p>
      <Link to="/register" className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700">
        Get Started
      </Link>
    </div>
  );
}
