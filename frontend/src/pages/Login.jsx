import React ,{useState} from "react";
import axios from "axios";

import { useAuth } from "../context/authContext.jsx";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] =useState(""); 
  const [error, setError] = useState(null); 
  const {login} = useAuth();
const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const response = await axios.post("http://localhost:5000/api/auth/login", {
      email,
      password,
    });
    console.log(response);
    console.log("Login successful:", response.data);
     if(response.data.success){
      login(response.data.user);
      localStorage.setItem("token", response.data.token);

      if(response.data.user.role === "admin"){
        window.location.href = "/admin-dashboard";
      }else{
        window.location.href = "/employee-dashboard";
      }
     }
    // Handle successful login (e.g., redirect, store token, etc.)
  } catch (error) {
    

    setError(error.response ? error.response.data.message : "Login failed");
  
  } 
}


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-pink-600 from 50% ">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-pacific font-bold text-center text-gray-800 mb-6">
          Employee Login
        </h2>
        {error && <p className="text-red-500 text-center">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input 
              type="email"
              placeholder="Enter your email"
              required
              onChange={(e)=>setEmail(e.target.value)}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              required
                onChange={(e)=>setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Remember me */}
          <div className="flex items-center justify-between">
            <label className="flex items-center text-sm text-gray-600">
              <input type="checkbox" className="mr-2" />
              Remember me
            </label>
            <a href="#" className="text-sm text-teal-600 hover:underline">
              Forgot password?
            </a>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-pink-500 text-white py-2 rounded-md hover:bg-pink-700 transition"
          >
            Login
          </button>
        </form>

        {/* Footer */}
        {/* <p className="text-center text-sm text-gray-600 mt-6">
          Don’t have an account?{" "}
          <span className="text-blue-600 cursor-pointer hover:underline">
            Contact Admin
          </span>
        </p> */}
      </div>
    </div>
  );
}
