import React, { useState } from "react";

export default function UserRequests(){
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [budget, setBudget] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [items, setItems] = useState([]);

  function addRequest(e){
    e.preventDefault();
    const req = { id: Date.now(), name: name, phone: phone, budget: budget, location: location, message: message };
    const next = items.slice();
    next.push(req);
    setItems(next);
    setName(""); setPhone(""); setBudget(""); setLocation(""); setMessage("");
  }

  return (
    <section className="card">
      <h2 className="heading text-xl">Incoming User Requests</h2>
      <p className="subtle mb-4">Requests from users who need a home (UI only)</p>

      <form onSubmit={addRequest} className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
        <div>
          <label className="block text-slate-800 text-sm mb-1">Name</label>
          <input value={name} onChange={(e)=> setName(e.target.value)} className="input" />
        </div>
        <div>
          <label className="block text-slate-800 text-sm mb-1">Phone</label>
          <input value={phone} onChange={(e)=> setPhone(e.target.value)} className="input" />
        </div>
        <div>
          <label className="block text-slate-800 text-sm mb-1">Budget (₹)</label>
          <input value={budget} onChange={(e)=> setBudget(e.target.value)} className="input" />
        </div>
        <div>
          <label className="block text-slate-800 text-sm mb-1">Preferred Location</label>
          <input value={location} onChange={(e)=> setLocation(e.target.value)} className="input" />
        </div>
        <div>
          <label className="block text-slate-800 text-sm mb-1">Note</label>
          <input value={message} onChange={(e)=> setMessage(e.target.value)} className="input" />
        </div>
        <div className="md:col-span-5">
          <button className="btn-primary">Add Request</button>
        </div>
      </form>

      <div className="grid gap-3">
        {items.map(function(it){
          return (
            <div key={it.id} className="rounded-xl bg-slate-50 border border-slate-200 p-4">
              <div className="text-slate-900 font-medium">{it.name} <span className="text-slate-600">({it.phone})</span></div>
              <div className="text-slate-700 text-sm">Budget: ₹{it.budget} · Location: {it.location}</div>
              <div className="text-slate-700">{it.message}</div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
