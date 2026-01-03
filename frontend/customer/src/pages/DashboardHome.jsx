import React, { useState } from "react";
import MiniLineChart from "../components/MiniLineChart.jsx";
import MiniBarChart from "../components/MiniBarChart.jsx";
import { FaInbox, FaHome, FaCheckCircle, FaUserPlus } from "react-icons/fa";

export default function DashboardHome(){
  const [totalRequests, setTotalRequests] = useState(42);
  const [totalPosts, setTotalPosts] = useState(18);
  const [approved, setApproved] = useState(27);
  const [newUsers, setNewUsers] = useState(6);

  const [reqTrend, setReqTrend] = useState([8, 12, 9, 15, 14, 18, 20, 22, 19, 24, 28, 30]);
  const [postBars, setPostBars] = useState([
    { label: "Flats", value: 6 },
    { label: "Rooms", value: 4 },
    { label: "Studios", value: 3 },
    { label: "PG", value: 5 }
  ]);

  return (
    <section className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <div className="subtle text-xs">Total Requests</div>
              <div className="heading text-2xl">{totalRequests}</div>
            </div>
            <div className="badge"><FaInbox className="mr-1" /> Live</div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <div className="subtle text-xs">Total Posts</div>
              <div className="heading text-2xl">{totalPosts}</div>
            </div>
            <div className="badge"><FaHome className="mr-1" /> Active</div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <div className="subtle text-xs">Approved Matches</div>
              <div className="heading text-2xl">{approved}</div>
            </div>
            <div className="badge"><FaCheckCircle className="mr-1" /> Ok</div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <div className="subtle text-xs">New Users</div>
              <div className="heading text-2xl">{newUsers}</div>
            </div>
            <div className="badge"><FaUserPlus className="mr-1" /> Today</div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="heading text-lg">Requests (last 12 months)</h3>
          </div>
          <MiniLineChart data={reqTrend} height={160} />
        </div>
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="heading text-lg">Posts by Category</h3>
          </div>
          <MiniBarChart series={postBars} height={160} />
          <div className="mt-3 flex gap-3 text-slate-700 text-sm">
            {
              postBars.map(function(item, idx){
                return (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-brand-500 inline-block"></span>
                    {item.label}: {item.value}
                  </div>
                )
              })
            }
          </div>
        </div>
      </div>
    </section>
  )
}
