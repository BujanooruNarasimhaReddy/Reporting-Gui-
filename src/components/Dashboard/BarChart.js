// import React, { useEffect, useState } from "react";
// import { getRouterUrl } from "../configloader";

// const Barchart = () => {
//   const [chartData, setChartData] = useState([]);
//   const [routerUrl, setRouterUrl] = useState("");

//   const zoneId = localStorage.getItem("zoneId") || 1;
//   const circleId = localStorage.getItem("circleId") || 19;
//   const ssaId = localStorage.getItem("ssaId");

//   useEffect(() => {
//     const fetchRouterUrl = async () => {
//       try {
//         const url = await getRouterUrl();
//         setRouterUrl(url);
//       } catch (err) {
//         console.error("Error fetching router URL:", err);
//       }
//     };
//     fetchRouterUrl();
//   }, []);

//   useEffect(() => {
//     if (!routerUrl) return;

//     const fetchData = async () => {
//       try {
//         const today = new Date();
//         const todayFormatted = `${today.getFullYear()}-${String(
//           today.getMonth() + 1
//         ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

//         const twoMonthsAgo = new Date();
//         twoMonthsAgo.setMonth(twoMonthsAgo.getMonth() - 2);
//         const twoMonthsAgoFormatted = `${twoMonthsAgo.getFullYear()}-${String(
//           twoMonthsAgo.getMonth() + 1
//         ).padStart(2, "0")}-${String(twoMonthsAgo.getDate()).padStart(2, "0")}`;

//         const bodyData = {
//           fromDate: twoMonthsAgoFormatted,
//           toDate: todayFormatted,
//           zoneId: Number(zoneId),
//           circleId: Number(circleId),
//         };

//         if (ssaId) bodyData.ssaId = Number(ssaId);

//         const res = await fetch(`${routerUrl}/ctopup-api-reports/dashboard`, {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(bodyData),
//         });

//         const json = await res.json();
//         setChartData(json.data || []);
//       } catch (err) {
//         console.error("Error fetching chart data:", err);
//       }
//     };

//     fetchData();
//   }, [routerUrl, zoneId, circleId, ssaId]);

//   if (!chartData || chartData.length === 0) {
//     return <h4 style={{ textAlign: "center", marginTop: "50px" }}>Loading chart data...</h4>;
//   }

//   // Group data by type
//   const groupedData = chartData.reduce((acc, curr) => {
//     if (!acc[curr.type]) acc[curr.type] = [];
//     acc[curr.type].push(curr);
//     return acc;
//   }, {});

//   // Determine max value for scaling
//   const maxValue = Math.max(
//     ...chartData.flatMap((item) => [item.total_count, item.total_amount])
//   );

//   // Y-axis scale
//   const yAxisStep = 3000;
//   const yAxisLabels = [];
//   for (let i = 0; i <= maxValue + yAxisStep; i += yAxisStep) yAxisLabels.push(i);

//   const scaleFactor = 300 / (yAxisLabels[yAxisLabels.length - 1] || 1); // max bar height = 300px

//   const types = Object.keys(groupedData);

//   return (
//     <div style={{ width: "95%", margin: "30px auto" }}>
//       <h3 style={{ textAlign: "center", marginBottom: "20px" }}>Transactions & Commission</h3>

//       <div style={{ display: "flex", gap: "10px" }}>
//         {/* Y-axis */}
//         <div
//           style={{
//             display: "flex",
//             flexDirection: "column",
//             justifyContent: "flex-end",
//             alignItems: "flex-end",
//             height: "350px",
//             paddingRight: "10px",
//             fontSize: "12px",
//           }}
//         >
//           {yAxisLabels.reverse().map((label, idx) => (
//             <div
//               key={idx}
//               style={{ flex: 1, borderTop: "1px dashed #ccc", width: "40px", textAlign: "right" }}
//             >
//               {label}
//             </div>
//           ))}
//         </div>

//         {/* Bars */}
//         <div
//           style={{
//             display: "flex",
//             alignItems: "flex-end",
//             justifyContent: "center",
//             gap: "20px",
//             height: "350px",
//             flexGrow: 1,
//             borderBottom: "1px solid #333",
//             paddingBottom: "10px",
//           }}
//         >
//           {types.map((type, idx) => (
//             <div
//               key={idx}
//               style={{
//                 display: "flex",
//                 flexDirection: "column",
//                 alignItems: "center",
//                 gap: "4px",
//               }}
//             >
//               {groupedData[type].map((item, i) => (
//                 <div
//                   key={i}
//                   style={{
//                     height: `${item.total_count * scaleFactor}px`,
//                     width: "40px",
//                     backgroundColor: i === 0 ? "#4caf50" : "#2196f3",
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "center",
//                     color: "#fff",
//                     fontWeight: "bold",
//                     borderRadius: "3px 3px 0 0",
//                   }}
//                   title={`${item.type} - Count: ${item.total_count} Amount: ${item.total_amount}`}
//                 >
//                   {i === 0 ? item.total_count : item.total_amount}
//                 </div>
//               ))}

//               <div
//                 style={{
//                   marginTop: "8px",
//                   textAlign: "center",
//                   width: "50px",
//                   fontSize: "12px",
//                   wordWrap: "break-word",
//                 }}
//               >
//                 {type}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Legend */}
//       <div style={{ marginTop: "20px", display: "flex", justifyContent: "center", gap: "20px" }}>
//         <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
//           <div style={{ width: "20px", height: "20px", backgroundColor: "#4caf50" }}></div>
//           <span>Total Count</span>
//         </div>
//         <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
//           <div style={{ width: "20px", height: "20px", backgroundColor: "#2196f3" }}></div>
//           <span>Total Amount</span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Barchart;
