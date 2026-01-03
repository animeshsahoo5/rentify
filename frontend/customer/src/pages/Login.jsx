import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login(){
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // function onSubmit(e){
  //   e.preventDefault();
  //   navigate("/owner");
  // }

  const onSubmit=async(e)=>{
    e.preventDefault()

    try {
      const response = await axios.post("http://localhost:1105/userApi/loginUser",{email,password})
      console.log(response.data.data);
      
      localStorage.setItem("userID",response.data.data._id)
      if(response.data.ok){
        alert(response.data.message)
      }
      localStorage.setItem("authToken",response.data.token)
      navigate("/owner")
    } catch (error) {
      console.log("error",error.response?.data || error.message);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md card">
        <h2 className="heading text-2xl mb-1">Owner Login</h2>
        <p className="subtle mb-6">Access your rental dashboard</p>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-slate-800 text-sm mb-1">Email</label>
            <input
              value={email}
              onChange={(e)=> setEmail(e.target.value)}
              type="email"
              placeholder="you@example.com"
              className="input"
              required
            />
          </div>
          <div>
            <label className="block text-slate-800 text-sm mb-1">Password</label>
            <input
              value={password}
              onChange={(e)=> setPassword(e.target.value)}
              type="password"
              placeholder="••••••••"
              className="input"
              required
            />
          </div>
          <button type="submit" className="btn-primary w-full">Login</button>
        </form>
        <p className="text-sm mt-4 text-slate-700">
          Don't have an account? <Link to="/signup" className="text-brand-700 underline">Sign up</Link>
        </p>
      </div>
    </div>
  )
}
