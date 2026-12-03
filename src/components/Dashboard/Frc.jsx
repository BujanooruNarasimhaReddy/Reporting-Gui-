import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell
} from "recharts";
import { motion } from "framer-motion";
import { TrendingUp, CreditCard, BarChart3, Layers } from "lucide-react";

const Frc = () => {
  const [data, setData] = useState(null);
  const [activeTab, setActiveTab] = useState("count");
  const [selectedPeriod, setSelectedPeriod] = useState("Last Year");
  const [loading, setLoading] = useState(true);
  const [hoveredBar, setHoveredBar] = useState(null);

  const periodMapping = {
    Today: "daily",
    "Last Week": "weekly",
    "Last Month": "monthly",
    "Last Year": "yearly",
  };

  useEffect(() => {
    fetchData();
  }, [selectedPeriod]);

  const fetchData = async () => {
    setLoading(true);
    const HrmsId = localStorage.getItem("hrmsId") || "DEMO_ID";
    try {
      const res = await axios.post(
        "https://reportsgui.pyrogroup.com/ctopup-reporting-api/app-reports/frcDashboard",
        { time: periodMapping[selectedPeriod], hrmsid: HrmsId }
      );
      setData(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const formatNumber = (num) => new Intl.NumberFormat("en-IN").format(Number(num));

  if (loading || !data) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
        <div className="text-center">
          <div className="spinner-border text-warning mb-2" role="status"></div>
          <p className="text-muted fw-medium">Loading Analytics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid p-4 mt-5" style={{ backgroundColor: "#f4f7fe", minHeight: "100vh" }}>

      {/* Header Section */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
        <div>
          <h3 className="fw-bold text-dark m-0">FRC Performance</h3>
          <p className="text-muted small m-0">Real-time recharge and revenue metrics</p>
        </div>
        <div className="bg-white p-1 rounded-pill shadow-sm border d-flex">
          {Object.keys(periodMapping).map((period) => (
            <button
              key={period}
              className={`btn btn-sm rounded-pill px-3 border-0 transition-all ${selectedPeriod === period ? "btn shadow-sm fw-bold text-white" : "text-muted"
                }`}
              onClick={() => setSelectedPeriod(period)}
              style={{
                backgroundColor: selectedPeriod === period ? "#F26522" : "transparent"
              }}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="row g-4 mb-4">
        {[
          { title: "Total Transactions", value: data.totalCount, icon: <CreditCard size={20} />, color: "#F26522", bg: "#ffe8e6" },
          { title: "Total Revenue", value: `₹${formatNumber(data.totalAmount)}`, icon: <TrendingUp size={20} />, color: "#20c997", bg: "#e6fcf5" }
        ].map((stat, i) => (
          <motion.div
            key={i} className="col-md-6"
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }}
          >
            <div className="card border-0 shadow-sm p-2 h-100 overflow-hidden" style={{ borderRadius: '20px' }}>
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <span className="badge mb-2 px-3 py-2 rounded-pill" style={{ backgroundColor: stat.bg, color: stat.color }}>
                    {stat.icon} <span className="ms-1 fw-bold">{stat.title}</span>
                  </span>
                  <h2 className="fw-black m-0" style={{ fontSize: '2.2rem', letterSpacing: '-1px' }}>
                    {stat.title.includes("Revenue") ? stat.value : formatNumber(stat.value)}
                  </h2>
                </div>
                <div className="text-light opacity-25">
                  <Layers size={60} />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bar Chart Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="card border-0 shadow-sm p-4 mb-4"
        style={{ borderRadius: '24px' }}
      >
        <div className="d-flex justify-content-between align-items-center mb-5">
          <div className="d-flex align-items-center">
            <div className="bg-warning p-2 rounded-3 me-3 text-white shadow-sm">
              <BarChart3 size={24} />
            </div>
            <h5 className="fw-bold m-0">Monthly Volume</h5>
          </div>
          <div className="btn-group bg-light p-1 rounded-3">
            <button
              className={`btn btn-sm px-4 border-0 ${activeTab === 'count' ? 'btn-dark shadow-sm' : 'text-muted'}`}
              onClick={() => setActiveTab('count')}
            >Count</button>
            <button
              className={`btn btn-sm px-4 border-0 ${activeTab === 'revenue' ? 'btn-dark shadow-sm' : 'text-muted'}`}
              onClick={() => setActiveTab('revenue')}
            >Revenue</button>
          </div>
        </div>

        <div style={{ width: '100%', height: 350 }}>
          <ResponsiveContainer>
            <BarChart
              data={data.monthWise}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
              onMouseMove={(state) => {
                if (state.activeTooltipIndex !== null) setHoveredBar(state.activeTooltipIndex);
              }}
              onMouseLeave={() => setHoveredBar(null)}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fw: 500, fill: '#6c757d' }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: '#adb5bd' }}
              />
              <Tooltip
                cursor={{ fill: '#f8f9fa' }}
                contentStyle={{ borderRadius: '15px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', padding: '15px' }}
              />
              <Bar
                dataKey={activeTab === 'count' ? 'count' : 'amount'}
                radius={[8, 8, 0, 0]}
                barSize={40}
                animationDuration={2000}
              >
                {data.monthWise.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={hoveredBar === index ? '#212529' : '#F26522'}
                    style={{ transition: 'fill 0.3s ease' }}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Table Section */}
      <div className="card border-0 shadow-sm p-4" style={{ borderRadius: '24px' }}>
        <h5 className="fw-bold mb-4">Detailed Analytics Table</h5>
        <div className="table-responsive">
          <table className="table table-borderless align-middle">
            <thead>
              <tr className="text-muted border-bottom" style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                <th className="pb-3">Month</th>
                <th className="pb-3 text-center">Transactions</th>
                <th className="pb-3 text-end">Revenue Generated</th>
              </tr>
            </thead>
            <tbody>
              {data.monthWise.map((item, index) => (
                <tr key={index} className="border-bottom-subtle">
                  <td className="py-3 fw-bold text-dark">{item.month}</td>
                  <td className="text-center py-3">
                    <span className="badge bg-light text-dark fw-medium px-3 py-2 border">{formatNumber(item.count)}</span>
                  </td>
                  <td className="text-end py-3">
                    <span className="fw-bold text-dark">₹{formatNumber(item.amount)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Frc;