import { useNavigate } from "react-router-dom";

export default function TemplateSelect() {
  const navigate = useNavigate();

  const templates = [
    { id: 1, name: "Modern", color: "bg-blue-100" },
    { id: 2, name: "Simple", color: "bg-green-100" },
    { id: 3, name: "Professional", color: "bg-yellow-100" },
  ];

  const handleSelect = (templateId) => {
    localStorage.setItem("selectedTemplate", templateId);
    navigate("/preview");
  };

  return (
    <div className="p-10 text-center">
      <h2 className="text-3xl font-bold text-blue-600 mb-6">
        Choose Your Resume Template
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {templates.map((t) => (
          <div
            key={t.id}
            onClick={() => handleSelect(t.id)}
            className={`cursor-pointer rounded-lg shadow p-8 ${t.color} hover:scale-105 transition`}
          >
            <h3 className="text-xl font-semibold">{t.name}</h3>
            <p className="text-gray-600 mt-2">Clean & professional look</p>
          </div>
        ))}
      </div>
    </div>
  );
}
