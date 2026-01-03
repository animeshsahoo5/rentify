import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Signup(){
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  // function onSubmit(e){
  //   e.preventDefault();
  //   navigate("/login");
  // }

  const onSubmit= async(e)=>{
    e.preventDefault()
    try {
      const response= await axios.post("http://localhost:1105/userApi/createUser",{name,email,password,phone,role})
      console.log("froentend response",response.data);
      
      if(response.data.message){
        alert(response.data.message)
      }
      navigate("/login")
    } catch (error) {
      console.log("error:", error.response?.data || error.message);

    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md card">
        <h2 className="heading text-2xl mb-1">Create Owner Account</h2>
        <p className="subtle mb-6">Sign up to manage your rentals</p>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-slate-800 text-sm mb-1">Full Name</label>
            <input
              value={name}
              onChange={(e)=> setName(e.target.value)}
              type="text"
              placeholder="Your name"
              className="input"
              required
            />
          </div>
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
          <div className="grid grid-cols-2 gap-3">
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
            <div>
              <label className="block text-slate-800 text-sm mb-1">Phone</label>
              <input
                value={phone}
                onChange={(e)=> setPhone(e.target.value)}
                type="tel"
                placeholder="9999999999"
                className="input"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-slate-800 text-sm mb-1">Role</label>
            <input
              value={role}
              onChange={(e)=> setRole(e.target.value)}
              type="text"
              placeholder="renter/owner"
              className="input"
              required
            />
          </div>
          <button type="submit" className="btn-primary w-full">Create account</button>
        </form>
        <p className="text-sm mt-4 text-slate-700">
          Already have an account? <Link to="/login" className="text-brand-700 underline">Login</Link>
        </p>
      </div>
    </div>
  )
}
