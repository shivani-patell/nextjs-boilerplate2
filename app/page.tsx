"use client";
import { useState } from "react";

export default function FrontlineFeedback() {
  const [formData, setFormData] = useState({
    q1: "",
    q2: "",
    q3: [] as string[],
    q4: "",
    q5: "",
    q6: "",
    q7: "",
    q8: "",
    q9: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({
        ...prev,
        q3: checked
          ? [...prev.q3, value]
          : prev.q3.filter((v) => v !== value),
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submission:", formData);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-8">
        <div className="bg-white p-12 rounded-2xl shadow-2xl max-w-md w-full text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">✅ Submitted!</h1>
          <p className="text-gray-600 mb-8">Thanks – data logged safely.</p>
          <button
            onClick={() => setSubmitted(false)}
            className="bg-indigo-600 text-white px-8 py-3 rounded-xl hover:bg-indigo-700 transition"
          >
            New Response
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto bg-white shadow-2xl rounded-3xl overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-white">
          <h1 className="text-3xl font-bold mb-2">📊 Frontline Feedback</h1>
          <p className="opacity-90 mb-4">1 min optional. Confidential. Tracks supply + client needs.</p>
        </div>
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              1. What drug did you expect to use today?
            </label>
            <select
              name="q1"
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              <option value="">Select...</option>
              <option value="fentanyl">Fentanyl</option>
              <option value="heroin-down">Heroin/Down</option>
              <option value="meth">Meth</option>
              <option value="crack-coke">Crack/Coke</option>
              <option value="mdma">MDMA</option>
              <option value="benzos">Benzos</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              2. What do you think the drug actually was?
            </label>
            <input
              name="q2"
              type="text"
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              3. Did you experience any unusual effects? (select all)
            </label>
            <div className="space-y-2">
              {["shorter-high", "longer-high", "new-crash", "physical-od-risk", "psych-panic", "other"].map(
                (opt) => (
                  <label
                    key={opt}
                    className="flex items-center p-3 bg-gray-50 rounded-xl hover:bg-gray-100 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      name="q3"
                      value={opt}
                      onChange={handleChange}
                      className="mr-3 h-5 w-5 text-indigo-600"
                    />
                    {opt
                      .replace("-", " ")
                      .replace(/\w/g, (l) => l.toUpperCase())}
                  </label>
                )
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              4. Is this a one‑off or a pattern?
            </label>
            <select
              name="q4"
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">Select...</option>
              <option value="one-off">One‑off</option>
              <option value="recent">Recent pattern</option>
              <option value="common">Common now</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              5. Was this batch different?
            </label>
            <input
              name="q5"
              type="text"
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              6. How many prior OAT treatments have you tried?
            </label>
            <select
              name="q6"
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">Select...</option>
              <option value="0">0</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3+">3+</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              7. Did fear of stigma stop you reporting before?
            </label>
            <select
              name="q7"
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">Select...</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              8. How do you prefer treatment decisions?
            </label>
            <select
              name="q8"
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">Select...</option>
              <option value="full-control">Full control med/dose</option>
              <option value="shared-staff">Shared with staff</option>
              <option value="provider-decides">Provider decides</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              9. Staff ID (optional):
            </label>
            <input
              name="q9"
              type="text"
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 px-8 rounded-2xl text-lg font-bold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-xl"
          >
            Submit Feedback
          </button>
        </form>
      </div>
    </div>
  );
}
