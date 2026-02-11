'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { toast } from 'react-toastify';

export default function TemplateForm() {
  const router = useRouter();

  const [specialization, setSpecialization] = useState('');
  const [workStyle, setWorkStyle] = useState('');
  const [defaultSections, setDefaultSections] = useState('');
  const [isEdit, setIsEdit] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const [data, setData] = useState({
    specialization: '',
    workStyle: '',
    description: '',
  });

  const workStyleOptions = [
    { value: '', label: 'Select work style' },
    { value: 'remote', label: 'Remote' },
    { value: 'hybrid', label: 'Hybrid' },
    { value: 'onsite', label: 'On-site' },
    { value: 'flexible', label: 'Flexible' },
  ];

useEffect(() => {
  const getProfileData = async () => {
    try {
      const token = localStorage.getItem("authToken");

      console.log("Token in browser:", token); // 👉 check this

      if (!token) {
        return router.push("/login");
      }

      const res = await axios.get(
        "https://wizword.onrender.com/api/v1/profile",
        {
          headers: {
            authorization: `hello ${token}`,   
          },
        }
      );

      console.log("Profile:", res.data);

    } catch (error: any) {
      console.log("Full error:", error.response?.data || error.message);

      // if (error.response?.status === 401) {
      //   localStorage.removeItem("authToken");
      //   router.push("/login");
      // }
    }
  };

  getProfileData();
}, []);




//   useEffect(() => {
//   const token = localStorage.getItem("authToken");

//   if (!token) {
//     router.push("/login");
//     return;
//   }

//   const fetchProfile = async () => {
//     setIsLoading(true);
//     try {
//       const res = await axios.get(
//         "https://wizword.onrender.com/api/v1/profile", 
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       setData({
//         specialization: res.data.specialization || "",
//         workStyle: res.data.workStyle || "",
//         description: res.data.description || "",
//       });

//     } catch (err: any) {
//       console.error("Error fetching profile:", err);

//       // If token is invalid → send back to login
//       if (err.response?.status === 401) {
//         localStorage.removeItem("authToken");
//         router.push("/login");
//       }

//     } finally {
//       setIsLoading(false);
//     }
//   };

//   fetchProfile();
// }, [router]);



  const handleSubmit = async (e: any) => {
    e.preventDefault();
    // you can POST/PUT template here later
  };

  if (isLoading) {
    return <div className="p-10 text-center">Loading profile...</div>;
  }

  return (
    <>
      {isEdit ? (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
          <div className="w-96 bg-white p-5 rounded-2xl shadow-lg relative">
            <button
              className="absolute top-4 right-4 p-2 border rounded-full hover:bg-gray-100"
              onClick={() => setIsEdit(false)}
            >
              ✏️
            </button>

            <span className="inline-block bg-indigo-100 text-indigo-700 px-3 py-1 text-xs rounded-full">
              {data.workStyle}
            </span>

            <p className="text-xs text-gray-500 mt-4">Specialization</p>
            <p className="text-base font-medium">{data.specialization}</p>

            <p className="text-xs text-gray-500 mt-3">Description</p>
            <p className="text-sm text-gray-700">{data.description}</p>
          </div>
        </div>
      ) : (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-100 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-2xl">
            <h2 className="text-2xl font-bold mb-4 text-black">Profile Template</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <input
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
                className="w-full px-4 py-2 border rounded-md text-black"
                placeholder="Specialization"
              />

              <select
                value={workStyle}
                onChange={(e) => setWorkStyle(e.target.value)}
                className="w-full px-4 py-2 border rounded-md text-black"
              >
                {workStyleOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>

              <textarea
                value={defaultSections}
                onChange={(e) => setDefaultSections(e.target.value)}
                rows={5}
                className="w-full px-4 py-2 border rounded-md text-black"
                placeholder="Default sections"
              />

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-purple-600 text-white py-3 rounded-md"
              >
                {isLoading ? "Saving..." : "Save Template"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
