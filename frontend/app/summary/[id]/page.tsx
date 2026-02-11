"use client";

type Client = {
  id: string;
  clientName: string;
  projectSummary: string;
  goals: string;
  specialization: string;
  workStyle: string;
  defaultSections: string[];
};

const clients: Client[] = [
  {
    id: "1",
    clientName: "Acme Pvt Ltd",
    projectSummary: "E-commerce dashboard with analytics",
    goals: "Improve UX and increase conversions",
    specialization: "Coding",
    workStyle: "Hybrid",
    defaultSections: ["Profile", "Skills", "Projects"],
  },
  {
    id: "2",
    clientName: "Tech Corp",
    projectSummary: "SaaS admin panel",
    goals: "Reduce load time",
    specialization: "Full Stack",
    workStyle: "Remote",
    defaultSections: ["Overview", "Stack", "Roadmap"],
  },
];

type Props = {
  params: { id: string };
};

export default function ClientPage({ params }: Props) {
  const client = clients.find((c) => c.id === params.id);

  if (client) {
    return <div className="p-6">Client not found</div>;
  }

  return (
    // <div className="flex justify-center p-6 bg-gray-100 min-h-screen">
    //   <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-5 space-y-3">
    //     <div className="flex justify-between items-center">
    //       <h2 className="font-bold text-lg">👤 {client.clientName}</h2>
    //       <span className="bg-indigo-100 text-indigo-700 px-3 py-1 text-xs rounded-full">
    //         {client.workStyle}
    //       </span>
    //     </div>

    //     <p className="text-xs text-gray-500">Project Summary</p>
    //     <p className="text-sm">{client.projectSummary}</p>

    //     <p className="text-xs text-gray-500">Goals / Objectives</p>
    //     <p className="text-sm">{client.goals}</p>

    //     <hr />

    //     <p className="text-xs text-gray-500">Specialization</p>
    //     <p className="text-sm font-medium">{client.specialization}</p>

    //     <div className="mt-3 p-3 border border-dashed rounded-lg bg-gray-50">
    //       <p className="text-xs text-gray-500 mb-2">
    //         Preview (Default Sections)
    //       </p>
    //       <ul className="list-disc ml-5 text-sm">
    //         {client.defaultSections.map((item, i) => (
    //           <li key={i}>{item}</li>
    //         ))}
    //       </ul>
    //     </div>
    //   </div>
    // </div>
  );
}
