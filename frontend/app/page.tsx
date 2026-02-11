'use client';

import axios from 'axios';
import { useState } from 'react';

import { toast } from 'react-toastify';
import Link from 'next/link';
import { useRouter } from 'next/navigation';


export default function LoginForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
const router =useRouter()
  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSubmit = async (e:any) => {
    e.preventDefault();
    setIsLoading(true);

    if (!email) return toast.error("Email is required");
    if (!validateEmail(email)) return toast.error("Enter a valid email");
    if (!password) return toast.error("Password is required");

  

    try {
      const response = await axios.post(
        'https://wizword.onrender.com/api/v1/user/register',
        { email, password }
      );

      if (response.status === 201) {
        toast.success(response.data.message || "Account created!");
        setIsLoading(false);
        router.push("/login")
      }

    } catch (error: any) {
      toast.error(error.response?.data?.message || "Signup failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
   <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">

        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Create your free account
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
           
            Create account
          </button>

        </form>

        <div className="mt-4 text-center">
          <Link href={"/login"} className="text-blue-600 hover:underline">
           
            Already have an account? Login
          
          </Link>
        </div>

      </div>
    </div>
  );
}
