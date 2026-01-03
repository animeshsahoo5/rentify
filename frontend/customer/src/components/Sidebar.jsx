import axios from "axios"
import { NavLink, useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { FaTachometerAlt, FaHome, FaListUl, FaUsers, FaSignOutAlt, FaUserCircle } from "react-icons/fa";

export default function Sidebar(){
  const [name, setName] = useState("Owner");
  const navigate = useNavigate();
  const userID = localStorage.getItem("userID");
  console.log(userID);
  

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await axios.get(`http://localhost:1105/userApi/getNamebyID/${userID}`);
        if (response.data.ok) {
          setName(response.data.data.name);
        }
      } catch (error) {
        console.log(error);
      }
    }
    fetchData();
  }, []);
  function onLogout(){
    localStorage.removeItem("authToken");
    navigate("/login");
  }

  function itemClass(isActive){
    let c = "nav-item";
    if(isActive){
      return c + " active";
    }
    return c;
  }

  return (
    <aside className="sidebar">
      <div className="profile">
        <FaUserCircle size={36} />
        <div>
          <div className="font-semibold leading-tight">{name}</div>
          <div className="text-white/80 text-xs">{name}@egmail.com</div>
        </div>
      </div>

      <nav className="flex-1 space-y-2">
        <NavLink to="/owner" end className={({isActive})=> itemClass(isActive)}>
          <FaTachometerAlt /> <span>Dashboard</span>
        </NavLink>
        <NavLink to="/owner/home-rent" className={({isActive})=> itemClass(isActive)}>
          <FaHome /> <span>Home Rent</span>
        </NavLink>
        <NavLink to="/owner/view-rent" className={({isActive})=> itemClass(isActive)}>
          <FaListUl /> <span>View Rent</span>
        </NavLink>
        <NavLink to="/owner/user-requests" className={({isActive})=> itemClass(isActive)}>
          <FaUsers /> <span>User Requests</span>
        </NavLink>
      </nav>

      <button onClick={onLogout} className="mt-auto flex items-center gap-3 px-4 py-2 rounded-xl bg-white/10 text-white hover:bg-white/20 transition">
        <FaSignOutAlt /> <span>Logout</span>
      </button>
    </aside>
  )
}
