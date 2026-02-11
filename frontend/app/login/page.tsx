'use client';


import axios from 'axios';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import Link from 'next/link';

export default function LoginForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };
const router = useRouter();
  const handleSubmit = async (e:any) => {
    e.preventDefault();
    setIsLoading(true);
 if (!email) return toast.error("Email is required");
    if (!validateEmail(email)) return toast.error("Enter a valid email");
    if (!password) return toast.error("Password is required");
    try {
      const response = await axios.post(
        'https://wizword.onrender.com/api/v1/user/login',
        { email, password }
      );

      if (response.status === 200) {
       localStorage.setItem("authToken", response.data.authToken);
        toast.success(response.data.message || "Login successful!");
        setIsLoading(false);
        router.push("/profile"); 
      }

    } catch (error: any) {
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
   <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">

        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
    Welcome Back
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border rounded-md text-black"
            placeholder="Enter your email"
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border rounded-md text-black"
            placeholder="Enter your password"
          />

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 
            flex items-center justify-center gap-2  
            ${isLoading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
          >
            {isLoading ? "Processing..." : "Login"}
          </button>

        </form>

        <div className="mt-4 text-center">
          <Link href={"/"} className="text-blue-600 hover:underline">
           Create an account
          </Link>
        </div>

      </div>
    </div>
  );
}
