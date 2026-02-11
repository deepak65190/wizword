"use client";
import { useState } from "react";
import { Plus, User, Target, FileText } from "lucide-react";

export default function ClientManager() {
  const [form, setForm] = useState({
    clientName: "",
    projectSummary: "",
    goals: "",
  });

  const [clients, setClients] = useState([]);

  const handleChange = (e:any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddClient = (e:any) => {
    e.preventDefault();
    if (!form.clientName || !form.projectSummary || !form.goals) return;

    // setClients([...clients, { ...form, id: Date.now() }]);
    setForm({ clientName: "", projectSummary: "", goals: "" });
  };

  return (
    <div className="min-h-screen bg-gray-50 text-black">
      <div className="w-full max-w-7xl mx-auto p-4 sm:p-6">
        <h1 className="text-xl sm:text-2xl font-bold mb-6">Client Workspace</h1>

        {/* FORM CARD */}
        <form
          onSubmit={handleAddClient}
          className="bg-white rounded-2xl shadow p-4 sm:p-6 mb-8 grid gap-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="col-span-1">
              <label className="text-xs text-gray-500">Client Name</label>
              <input
                name="clientName"
                value={form.clientName}
                onChange={handleChange}
                placeholder="Acme Pvt Ltd"
                className="w-full border rounded-lg p-2 mt-1"
              />
            </div>

            <div className="col-span-1 md:col-span-2">
              <label className="text-xs text-gray-500">Project Summary</label>
              <input
                name="projectSummary"
                value={form.projectSummary}
                onChange={handleChange}
                placeholder="E-commerce dashboard with analytics"
                className="w-full border rounded-lg p-2 mt-1"
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-gray-500">Goals / Objectives</label>
            <textarea
              name="goals"
              value={form.goals}
              onChange={handleChange}
              placeholder="Increase conversions, improve UX, reduce load time..."
              className="w-full border rounded-lg p-2 mt-1"
              rows={2}
            />
          </div>

          <button
            type="submit"
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg w-fit hover:bg-indigo-700"
          >
            <Plus size={16} /> Add Client
          </button>
        </form>

        {/* CLIENT LIST */}
        <h2 className="text-lg font-semibold mb-4">Your Clients</h2>

        {/* {clients.length === 0 ? (
          <div className="text-gray-500">No clients added yet.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {clients.map((c) => (
              <div key={c.id} className="bg-white rounded-xl shadow p-4 sm:p-5">
                <div className="flex items-center gap-2 font-semibold mb-2 text-sm sm:text-base">
                  <User size={16} /> {c.clientName}
                </div>

                <div className="text-sm text-gray-700 mb-2 flex items-start gap-2">
                  <FileText size={14} className="mt-1" /> {c.projectSummary}
                </div>

                <div className="text-sm text-gray-700 flex items-start gap-2">
                  <Target size={14} className="mt-1" /> {c.goals}
                </div>
              </div>
            ))}
          </div>
        )} */}
      </div>
    </div>
  );
}
