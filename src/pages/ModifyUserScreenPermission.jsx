// import React, { useEffect, useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import { getRouterUrl } from '../components/configloader'; 


// const ModifyUserScreenPermission = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   let hrmsId = localStorage.getItem('hrmsId');
//   let username = localStorage.getItem('username')
// let roleid = Number(localStorage.getItem("role_Id"));
//   // 🟢 API data passed via navigation state
//   const { apiData } = location.state;
//   const mod = apiData.data;
//   const [routerUrl, setRouterUrl] = useState("");

//     useEffect(() => {
//       const fetchRouterUrl = async () => {
//         try {
//           const url = await getRouterUrl();
       
//           setRouterUrl(url);
        
//         } catch (error) {
//           console.error("Error fetching base URL:", error);
//         }
//       };
  
//       fetchRouterUrl();
//     }, []);
//   // 🟢 Initialize checkbox values with data from API
//   const [checkboxValues, setCheckboxValues] = useState({
//     hrmsId: mod.hrmsId || "",
//     username:mod.username,
//     categoryWiseActivePosStatus: mod.categoryWiseActivePosStatus === 1,
//     channelWiseReport: mod.channelWiseReport === 1,
//     dealerStatusReport: mod.dealerStatusReport === 1,
//     dealerCreationReport: mod.dealerCreationReport === 1,
//     epinReport: mod.epinReport === 1,
//     frcStvChannelReport: mod.frcStvChannelReport === 1,
//     frcStvReport: mod.frcStvReport === 1,
//     lowBalanceReport: mod.lowBalanceReport === 1,
//     mnpCommissionReport: mod.mnpCommissionReport === 1,
//     mnpReport: mod.mnpReport === 1,
//     portalTransactionReport: mod.portalTransactionReport === 1,
//     pvStvReport: mod.pvStvReport === 1,
//     stockAllocationReport: mod.stockAllocationReport === 1,
//     salesReport: mod.salesReport === 1,
//     salesReconciliationReport: mod.salesReconciliationReport === 1,
//     selfcareAppReport: mod.selfcareAppReport === 1,
//     topPerformerReport: mod.topPerformerReport === 1,
//     walletPassbookReport: mod.walletPassbookReport === 1,
//     walletAdjustmentReport: mod.walletAdjustmentReport === 1,
//     thirteenDigitM2mReport: mod.thirteenDigitM2mReport === 1,
//            simInventoryReport: mod.simInventoryReport === 1,
//                simSwapReport: mod.simSwapReport === 1,
//            fancySaleReport: mod.fancySaleReport === 1,
//   });

//   const [message, setMessage] = useState("");
//   const [showPopup, setShowPopup] = useState(false);

//   // 🟢 Toggle checkbox change
//   const handleCheckboxChange = (field) => {
//     setCheckboxValues((prev) => ({
//       ...prev,
//       [field]: !prev[field],
//     }));
//   };

//   // 🟢 Submit handler
//   const submitHandler = async (e) => {
//     e.preventDefault();

//     const requestBody = {
//       hrmsId: checkboxValues.hrmsId,
//       updatedBy:username,
//       categoryWiseActivePosStatus: checkboxValues.categoryWiseActivePosStatus ? 1 : 0,
//       channelWiseReport: checkboxValues.channelWiseReport ? 1 : 0,
//       dealerStatusReport: checkboxValues.dealerStatusReport ? 1 : 0,
//       dealerCreationReport: checkboxValues.dealerCreationReport ? 1 : 0,
//       epinReport: checkboxValues.epinReport ? 1 : 0,
//       frcStvChannelReport: checkboxValues.frcStvChannelReport ? 1 : 0,
//       frcStvReport: checkboxValues.frcStvReport ? 1 : 0,
//       lowBalanceReport: checkboxValues.lowBalanceReport ? 1 : 0,
//       mnpCommissionReport: checkboxValues.mnpCommissionReport ? 1 : 0,
//       mnpReport: checkboxValues.mnpReport ? 1 : 0,
//       portalTransactionReport: checkboxValues.portalTransactionReport ? 1 : 0,
//       pvStvReport: checkboxValues.pvStvReport ? 1 : 0,
//       stockAllocationReport: checkboxValues.stockAllocationReport ? 1 : 0,
//       salesReport: checkboxValues.salesReport ? 1 : 0,
//       salesReconciliationReport: checkboxValues.salesReconciliationReport ? 1 : 0,
//       selfcareAppReport: checkboxValues.selfcareAppReport ? 1 : 0,
//       topPerformerReport: checkboxValues.topPerformerReport ? 1 : 0,
//       walletPassbookReport: checkboxValues.walletPassbookReport ? 1 : 0,
//       walletAdjustmentReport: checkboxValues.walletAdjustmentReport ? 1 : 0,
//       thirteenDigitM2mReport: checkboxValues.thirteenDigitM2mReport ? 1 : 0,
//             simInventoryReport: checkboxValues.simInventoryReport ? 1 : 0,
//                   simSwapReport: checkboxValues.simSwapReport ? 1 : 0,
//             fancySaleReport: checkboxValues.fancySaleReport ? 1 : 0,
//     };

//     try {
//       const response = await fetch(
//         `${routerUrl}/ctopup-api-reports/modifyreportpermissions/${checkboxValues.hrmsId}`,
//         {
    
//           method: "PUT",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(requestBody),
//         }
//       );

//       const data = await response.json();
//       setMessage(data.message || "Permissions updated successfully");
//       setShowPopup(true);
//     } catch (error) {
//       console.error("Error updating permissions:", error);
//       setMessage("Something went wrong. Please try again.");
//       setShowPopup(true);
//     }
//   };
// const handleClick = () => {
//   window.location.href="/ModifyPermissions"
// }
//   const handleOkPopup = () => {
//     setShowPopup(false);
//     navigate(-1); // Go back to previous page
//   };
// if (roleid == "1") {
//   return (
//     <div className="container" style={{ marginTop: "50px", marginLeft: "140px" }}>
//       <div className="row justify-content-center">
//         <div className="col-lg-12">
//           <div className="card shadow border rounded">
//             <div className="card-body p-4">
//               <h4 className="card-title text-center mb-4 rep-name">
//                 Reports Modify Screen Permissions
//               </h4>

//               <form autoComplete="off" onSubmit={submitHandler}>
//                   <div className="card mt-2" style={{ background: "#f2f2f2", paddingBottom: "10px" }}>
//                     {/* ✅ 1️⃣ Row: Category, Channel, Dealer Status */}
//                     <div className="row m-2">
//                       <div className="col-4 d-flex align-items-center">
//                         <input
//                           type="checkbox"
//                           name="categoryWiseActivePosStatus"
//                           className="form-check-input me-2"
//                           style={{ transform: "scale(0.9)" }}
//                           checked={checkboxValues.categoryWiseActivePosStatus}
//                           onChange={() => handleCheckboxChange("categoryWiseActivePosStatus")}
//                         />
//                         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//                           Category Wise Active POS
//                         </label>
//                       </div>
//                       <div className="col-4 d-flex align-items-center">
//                         <input
//                           type="checkbox"
//                           name="channelWiseReport"
//                           className="form-check-input me-2"
//                           style={{ transform: "scale(0.9)" }}
//                           checked={checkboxValues.channelWiseReport}
//                           onChange={() => handleCheckboxChange("channelWiseReport")}
//                         />
//                         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//                           Channel Wise Report
//                         </label>
//                       </div>
//                       <div className="col-4 d-flex align-items-center">
//                         <input
//                           type="checkbox"
//                           name="dealerStatusReport"
//                           className="form-check-input me-2"
//                           style={{ transform: "scale(0.9)" }}
//                           checked={checkboxValues.dealerStatusReport}
//                           onChange={() => handleCheckboxChange("dealerStatusReport")}
//                         />
//                         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//                           Dealer Status Report
//                         </label>
//                       </div>
//                     </div>

//                     {/* 2️⃣ Row: Dealer Creation, Epin, FRC/STV Channel */}
//                     <div className="row m-2 mt-3">
//                       <div className="col-4 d-flex align-items-center">
//                         <input
//                           type="checkbox"
//                           name="dealerCreationReport"
//                           className="form-check-input me-2"
//                           style={{ transform: "scale(0.9)" }}
//                           checked={checkboxValues.dealerCreationReport}
//                           onChange={() => handleCheckboxChange("dealerCreationReport")}
//                         />
//                         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//                           Dealer Creation Report
//                         </label>
//                       </div>
//                       <div className="col-4 d-flex align-items-center">
//                         <input
//                           type="checkbox"
//                           name="epinReport"
//                           className="form-check-input me-2"
//                           style={{ transform: "scale(0.9)" }}
//                           checked={checkboxValues.epinReport}
//                           onChange={() => handleCheckboxChange("epinReport")}
//                         />
//                         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//                           Epin Report
//                         </label>
//                       </div>
//                       <div className="col-4 d-flex align-items-center">
//                         <input
//                           type="checkbox"
//                           name="frcStvChannelReport"
//                           className="form-check-input me-2"
//                           style={{ transform: "scale(0.9)" }}
//                           checked={checkboxValues.frcStvChannelReport}
//                           onChange={() => handleCheckboxChange("frcStvChannelReport")}
//                         />
//                         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//                           FRC/STV Channel Report
//                         </label>
//                       </div>
//                     </div>

//                     {/* 3️⃣ Row: FRC/STV, Low Balance, MNP Commission */}
//                     <div className="row m-2 mt-3">
//                       <div className="col-4 d-flex align-items-center">
//                         <input
//                           type="checkbox"
//                           name="frcStvReport"
//                           className="form-check-input me-2"
//                           style={{ transform: "scale(0.9)" }}
//                           checked={checkboxValues.frcStvReport}
//                           onChange={() => handleCheckboxChange("frcStvReport")}
//                         />
//                         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//                           FRC/STV Report
//                         </label>
//                       </div>
//                       <div className="col-4 d-flex align-items-center">
//                         <input
//                           type="checkbox"
//                           name="lowBalanceReport"
//                           className="form-check-input me-2"
//                           style={{ transform: "scale(0.9)" }}
//                           checked={checkboxValues.lowBalanceReport}
//                           onChange={() => handleCheckboxChange("lowBalanceReport")}
//                         />
//                         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//                           Low Balance Report
//                         </label>
//                       </div>
//                       <div className="col-4 d-flex align-items-center">
//                         <input
//                           type="checkbox"
//                           name="mnpCommissionReport"
//                           className="form-check-input me-2"
//                           style={{ transform: "scale(0.9)" }}
//                           checked={checkboxValues.mnpCommissionReport}
//                           onChange={() => handleCheckboxChange("mnpCommissionReport")}
//                         />
//                         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//                           MNP Commission Report
//                         </label>
//                       </div>
//                     </div>

//                     {/* 4️⃣ Row: MNP, Portal Transaction, PV/STV */}
//                     <div className="row m-2 mt-3">
//                       <div className="col-4 d-flex align-items-center">
//                         <input
//                           type="checkbox"
//                           name="mnpReport"
//                           className="form-check-input me-2"
//                           style={{ transform: "scale(0.9)" }}
//                           checked={checkboxValues.mnpReport}
//                           onChange={() => handleCheckboxChange("mnpReport")}
//                         />
//                         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//                           MNP Report
//                         </label>
//                       </div>
//                       <div className="col-4 d-flex align-items-center">
//                         <input
//                           type="checkbox"
//                           name="portalTransactionReport"
//                           className="form-check-input me-2"
//                           style={{ transform: "scale(0.9)" }}
//                           checked={checkboxValues.portalTransactionReport}
//                           onChange={() => handleCheckboxChange("portalTransactionReport")}
//                         />
//                         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//                           Portal Transaction Report
//                         </label>
//                       </div>
//                       <div className="col-4 d-flex align-items-center">
//                         <input
//                           type="checkbox"
//                           name="pvStvReport"
//                           className="form-check-input me-2"
//                           style={{ transform: "scale(0.9)" }}
//                           checked={checkboxValues.pvStvReport}
//                           onChange={() => handleCheckboxChange("pvStvReport")}
//                         />
//                         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//                           PV/STV Report
//                         </label>
//                       </div>
//                     </div>

//                     {/* 5️⃣ Row: Stock Allocation, Sales, Sales Reconciliation */}
//                     <div className="row m-2 mt-3">
//                       <div className="col-4 d-flex align-items-center">
//                         <input
//                           type="checkbox"
//                           name="stockAllocationReport"
//                           className="form-check-input me-2"
//                           style={{ transform: "scale(0.9)" }}
//                           checked={checkboxValues.stockAllocationReport}
//                           onChange={() => handleCheckboxChange("stockAllocationReport")}
//                         />
//                         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//                           Stock Allocation Report
//                         </label>
//                       </div>
//                       <div className="col-4 d-flex align-items-center">
//                         <input
//                           type="checkbox"
//                           name="salesReport"
//                           className="form-check-input me-2"
//                           style={{ transform: "scale(0.9)" }}
//                           checked={checkboxValues.salesReport}
//                           onChange={() => handleCheckboxChange("salesReport")}
//                         />
//                         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//                           Sales Report
//                         </label>
//                       </div>
//                       <div className="col-4 d-flex align-items-center">
//                         <input
//                           type="checkbox"
//                           name="salesReconciliationReport"
//                           className="form-check-input me-2"
//                           style={{ transform: "scale(0.9)" }}
//                           checked={checkboxValues.salesReconciliationReport}
//                           onChange={() => handleCheckboxChange("salesReconciliationReport")}
//                         />
//                         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//                           Sales Reconciliation Report
//                         </label>
//                       </div>
//                     </div>

//                     {/* 6️⃣ Row: SelfCare App, Top Performer, Wallet Passbook */}
//                     <div className="row m-2 mt-3">
//                       <div className="col-4 d-flex align-items-center">
//                         <input
//                           type="checkbox"
//                           name="selfcareAppReport"
//                           className="form-check-input me-2"
//                           style={{ transform: "scale(0.9)" }}
//                           checked={checkboxValues.selfcareAppReport}
//                           onChange={() => handleCheckboxChange("selfcareAppReport")}
//                         />
//                         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//                           SelfCare App Report
//                         </label>
//                       </div>
//                       <div className="col-4 d-flex align-items-center">
//                         <input
//                           type="checkbox"
//                           name="topPerformerReport"
//                           className="form-check-input me-2"
//                           style={{ transform: "scale(0.9)" }}
//                           checked={checkboxValues.topPerformerReport}
//                           onChange={() => handleCheckboxChange("topPerformerReport")}
//                         />
//                         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//                           Top Performer Report
//                         </label>
//                       </div>
//                       <div className="col-4 d-flex align-items-center">
//                         <input
//                           type="checkbox"
//                           name="walletPassbookReport"
//                           className="form-check-input me-2"
//                           style={{ transform: "scale(0.9)" }}
//                           checked={checkboxValues.walletPassbookReport}
//                           onChange={() => handleCheckboxChange("walletPassbookReport")}
//                         />
//                         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//                           Wallet Passbook Report
//                         </label>
//                       </div>
//                     </div>

//                     {/* 7️⃣ Row: Wallet Adjustment, 13 Digit M2M, Sim Inventory */}
//                     <div className="row m-2 mt-3">
//                       <div className="col-4 d-flex align-items-center">
//                         <input
//                           type="checkbox"
//                           name="walletAdjustmentReport"
//                           className="form-check-input me-2"
//                           style={{ transform: "scale(0.9)" }}
//                           checked={checkboxValues.walletAdjustmentReport}
//                           onChange={() => handleCheckboxChange("walletAdjustmentReport")}
//                         />
//                         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//                           Wallet Adjustment Report
//                         </label>
//                       </div>
//                       <div className="col-4 d-flex align-items-center">
//                         <input
//                           type="checkbox"
//                           name="thirteenDigitM2mReport"
//                           className="form-check-input me-2"
//                           style={{ transform: "scale(0.9)" }}
//                           checked={checkboxValues.thirteenDigitM2mReport}
//                           onChange={() => handleCheckboxChange("thirteenDigitM2mReport")}
//                         />
//                         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//                           13 Digit M2M Report
//                         </label>
//                       </div>
//                       <div className="col-4 d-flex align-items-center">
//                         <input
//                           type="checkbox"
//                           name="simInventoryReport"
//                           className="form-check-input me-2"
//                           style={{ transform: "scale(0.9)" }}
//                           checked={checkboxValues.simInventoryReport}
//                           onChange={() => handleCheckboxChange("simInventoryReport")}
//                         />
//                         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//                           Sim Inventory
//                         </label>
//                       </div>
//                     </div>



//     <div className="row m-2 mt-3">
//                       <div className="col-4 d-flex align-items-center">
//                         <input
//                           type="checkbox"
//                           className="form-check-input me-2"
//                           style={{ transform: "scale(0.9)" }}
//                           checked={checkboxValues.simSwapReport}
//                           name="simSwapReport"
//                           onChange={() => handleCheckboxChange("simSwapReport")}
//                         />
//                         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//                          Sim Swap Report
//                         </label>
//                       </div>
//                       <div className="col-4 d-flex align-items-center">
//                         <input
//                           type="checkbox"
//                           name="fancySaleReport"
//                           className="form-check-input me-2"
//                           style={{ transform: "scale(0.9)" }}
//                           checked={checkboxValues.fancySaleReport}
//                           onChange={() => handleCheckboxChange("fancySaleReport")}
//                         />
//                         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//                          Vanity Sales Reports
//                         </label>
//                       </div>
                  
//                     </div>


//                     {/* Buttons */}
//                     <div className="text-center mt-3">
//                       <button
//                         type="submit"
//                         className="px-3 py-1 text-white border-0 rounded"
//                         style={{ backgroundColor: "#fc692a" }}
//                       >
//                         Submit
//                       </button>
//                       <button
//                         type="button"
//                         className="px-3 ms-3 py-1 text-white border-0 rounded"
//                         style={{ backgroundColor: "#fc692a" }}
//                           onClick={handleClick}
//                       >
//                         Cancel
//                       </button>
//                     </div>
//                   </div>
                

//                 {/* Popup */}
//                 {showPopup && (
//                   <div className="popup mt-5" style={{ width: "370px", marginLeft: "-90px" }}>
//                     <div
//                       className="popup-content d-flex justify-content-center align-items-center"
//                       style={{
//                         boxShadow: "10px 40px 10px rgba(0, 0, 0, 0.1)",
//                         border: "1px solid #fc692a",
//                       }}
//                     >
//                       <p>{message}</p>
//                       <button
//                         className="border-0 rounded text-white m-3"
//                         onClick={handleOkPopup}
//                         style={{
//                           backgroundColor: "#fc692a",
//                           padding: "5px 15px",
//                         }}
//                       >
//                         OK
//                       </button>
//                     </div>
//                   </div>
//                 )}
//               </form>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// if (roleid == "2") {
//   return (
//     <div className="container" style={{ marginTop: "50px", marginLeft: "140px" }}>
//       <div className="row justify-content-center">
//         <div className="col-lg-12">
//           <div className="card shadow border rounded">
//             <div className="card-body p-4">
//               <h4 className="card-title text-center mb-4 rep-name">
//                 Reports Modify Screen Permissions
//               </h4>

//               <form autoComplete="off" onSubmit={submitHandler}>
//               <div
//                   className="card  mt-2"
//                   style={{ background: "#f2f2f2", paddingBottom: "10px" }}
//                 >
//                   {/* ✅ 1st Row */}
// <div className="row m-2">
//   {/* 1️⃣ Category Wise Active POS */}
//   <div className="col-4 d-flex align-items-center">
// <input
//   type="checkbox"
//   name="categoryWiseActivePosStatus"
//   className="form-check-input me-2 border border-warning rounded-sm shadow-sm"
//   style={{
//     width: "60px",
//     height: "16px",
//     accentColor: "#fc692a",
//     borderWidth: "1.5px",
//     cursor: "pointer",
//     transform: "scale(0.9)",
//   }}
//   checked={checkboxValues.categoryWiseActivePosStatus}
//   onChange={() => handleCheckboxChange("categoryWiseActivePosStatus")}
// />

//     <label className="col-3 form-label mb-0" style={{ fontSize: "0.9rem" }}>
//       Category Wise Active POS
//     </label>


 
//   </div>

//   {/* 2️⃣ Channel Wise Report */}
//   <div className="col-4 d-flex align-items-center">
//     <input
//       type="checkbox"
//           name="channelWiseReport"
//       className="form-check-input me-2"
//       style={{ transform: "scale(0.9)" }}
//       checked={checkboxValues.channelWiseReport}
//       onChange={() => handleCheckboxChange("channelWiseReport")}
//     />
//     <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//       Channel Wise Report
//     </label>
//   </div>

//   {/* 3️⃣ Dealer Status Report */}
//   <div className="col-4 d-flex align-items-center">
//     <input
//       type="checkbox"
//       name="dealerStatusReport"
//       className="form-check-input me-2"
//       style={{ transform: "scale(0.9)" }}
//       checked={checkboxValues.dealerStatusReport}
//       onChange={() => handleCheckboxChange("dealerStatusReport")}
//     />
//     <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//       Dealer Status Report
//     </label>
//   </div>

//   {/* 4️⃣ Dealer Creation Report */}
 
// </div>

//  {/* Reports Permissions Section */}
// <div className="row m-2 mt-3">
//   {/* Dealer Creation Report */}
//   <div className="col-4 d-flex align-items-center">
//     <input
//     name="dealerCreationReport"
//       type="checkbox"
//       className="form-check-input me-2"
//       style={{ transform: "scale(0.9)" }}
//       checked={checkboxValues.dealerCreationReport}
//       onChange={() => handleCheckboxChange("dealerCreationReport")}
//     />
//     <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//       Dealer Creation Report
//     </label>
//   </div>

//   {/* Epin Report */}
//   <div className="col-4 d-flex align-items-center">
//     <input
//     name="epinReport"
//       type="checkbox"
//       className="form-check-input me-2"
//       style={{ transform: "scale(0.9)" }}
//       checked={checkboxValues.epinReport}
//       onChange={() => handleCheckboxChange("epinReport")}
//     />
//     <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//       Epin Report
//     </label>
//   </div>

//   {/* FRC/STV Channel Report */}
//   <div className="col-4 d-flex align-items-center">
//     <input
//     name="frcStvChannelReport"
//       type="checkbox"
//       className="form-check-input me-2"
//       style={{ transform: "scale(0.9)" }}
//       checked={checkboxValues.frcStvChannelReport}
//       onChange={() => handleCheckboxChange("frcStvChannelReport")}
//     />
//     <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//       FRC/STV Channel Report
//     </label>
//   </div>
// </div>

// {/* 2️⃣ FRC/STV Report, Low Balance Report, MNP Commission Report */}
// <div className="row m-2 mt-3">
//   <div className="col-4 d-flex align-items-center">
//     <input
//     name="frcStvReport"
//       type="checkbox"
//       className="form-check-input me-2"
//       style={{ transform: "scale(0.9)" }}
//       checked={checkboxValues.frcStvReport}
//       onChange={() => handleCheckboxChange("frcStvReport")}
//     />
//     <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//       FRC/STV Report
//     </label>
//   </div>

//   <div className="col-4 d-flex align-items-center">
//     <input
//       type="checkbox"
//       name="lowBalanceReport"
//       className="form-check-input me-2"
//       style={{ transform: "scale(0.9)" }}
//       checked={checkboxValues.lowBalanceReport}
//       onChange={() => handleCheckboxChange("lowBalanceReport")}
//     />
//     <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//       Low Balance Report
//     </label>
//   </div>

//   <div className="col-4 d-flex align-items-center">
//     <input
//       type="checkbox"
//       name="mnpCommissionReport"
//       className="form-check-input me-2"
//       style={{ transform: "scale(0.9)" }}
//       checked={checkboxValues.mnpCommissionReport}
//       onChange={() => handleCheckboxChange("mnpCommissionReport")}
//     />
//     <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//       MNP Commission Report
//     </label>
//   </div>
// </div>

// {/* 3️⃣ MNP Report, Portal Transaction Report, PV/STV Report */}
// <div className="row m-2 mt-3">
//   <div className="col-4 d-flex align-items-center">
//     <input
//       type="checkbox"
//       name="mnpReport"
//       className="form-check-input me-2"
//       style={{ transform: "scale(0.9)" }}
//       checked={checkboxValues.mnpReport}
//       onChange={() => handleCheckboxChange("mnpReport")}
//     />
//     <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//       MNP Report
//     </label>
//   </div>

//   <div className="col-4 d-flex align-items-center">
//     <input
//       type="checkbox"
//       name="portalTransactionReport"
//       className="form-check-input me-2"
//       style={{ transform: "scale(0.9)" }}
//       checked={checkboxValues.portalTransactionReport}
//       onChange={() => handleCheckboxChange("portalTransactionReport")}
//     />
//     <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//       Portal Transaction Report
//     </label>
//   </div>

//   <div className="col-4 d-flex align-items-center">
//     <input
//       type="checkbox"
//       name="pvStvReport"
//       className="form-check-input me-2"
//       style={{ transform: "scale(0.9)" }}
//       checked={checkboxValues.pvStvReport}
//       onChange={() => handleCheckboxChange("pvStvReport")}
//     />
//     <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//       PV/STV Report
//     </label>
//   </div>
// </div>

// {/* 4️⃣ Stock Allocation Report, Sales Report, Sales Reconciliation Report */}
// <div className="row m-2 mt-3">
//   <div className="col-4 d-flex align-items-center">
//     <input
//       type="checkbox"
//       name="stockAllocationReport"
//       className="form-check-input me-2"
//       style={{ transform: "scale(0.9)" }}
//       checked={checkboxValues.stockAllocationReport}
//       onChange={() => handleCheckboxChange("stockAllocationReport")}
//     />
//     <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//       Stock Allocation Report
//     </label>
//   </div>

//   <div className="col-4 d-flex align-items-center">
//     <input
//       type="checkbox"
//       name="salesReport"
//       className="form-check-input me-2"
//       style={{ transform: "scale(0.9)" }}
//       checked={checkboxValues.salesReport}
//       onChange={() => handleCheckboxChange("salesReport")}
//     />
//     <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//       Sales Report
//     </label>
//   </div>

//   <div className="col-4 d-flex align-items-center">
//     <input
//       type="checkbox"
//       name="salesReconciliationReport"
//       className="form-check-input me-2"
//       style={{ transform: "scale(0.9)" }}
//       checked={checkboxValues.salesReconciliationReport}
//       onChange={() => handleCheckboxChange("salesReconciliationReport")}
//     />
//     <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//       Sales Reconciliation Report
//     </label>
//   </div>
// </div>



//     {/* 6️⃣ Card - SelfCare App Report */}
// {/* 5️⃣ Selfcare App Report, Top Performer, Wallet Passbook */}
// <div className="row m-2 mt-3">
//   <div className="col-4 d-flex align-items-center">
//     <input
//       type="checkbox"
//       name="selfcareAppReport"
//       className="form-check-input me-2"
//       style={{ transform: "scale(0.9)" }}
//       checked={checkboxValues.selfcareAppReport}
//       onChange={() => handleCheckboxChange("selfcareAppReport")}
//     />
//     <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//       SelfCare App Report
//     </label>
//   </div>

//   <div className="col-4 d-flex align-items-center">
//     <input
//       type="checkbox"
//       name="topPerformerReport"
//       className="form-check-input me-2"
//       style={{ transform: "scale(0.9)" }}
//       checked={checkboxValues.topPerformerReport}
//       onChange={() => handleCheckboxChange("topPerformerReport")}
//     />
//     <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//       Top Performer Report
//     </label>
//   </div>

//   <div className="col-4 d-flex align-items-center">
//     <input
//       type="checkbox"
//       name="walletPassbookReport"
//       className="form-check-input me-2"
//       style={{ transform: "scale(0.9)" }}
//       checked={checkboxValues.walletPassbookReport}
//       onChange={() => handleCheckboxChange("walletPassbookReport")}
//     />
//     <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//       Wallet Passbook Report
//     </label>
//   </div>
// </div>

// {/* 6️⃣ Wallet Adjustment Report, 13 Digit M2M Report */}
// <div className="row m-2 mt-3">
//   <div className="col-4 d-flex align-items-center">
//     <input
//       type="checkbox"
//       name="walletAdjustmentReport"
//       className="form-check-input me-2"
//       style={{ transform: "scale(0.9)" }}
//       checked={checkboxValues.walletAdjustmentReport}
//       onChange={() => handleCheckboxChange("walletAdjustmentReport")}
//     />
//     <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//       Wallet Adjustment Report
//     </label>
//   </div>

//   <div className="col-4 d-flex align-items-center">
//     <input
//       type="checkbox"
//       name="thirteenDigitM2mReport"
//       className="form-check-input me-2"
//       style={{ transform: "scale(0.9)" }}
//       checked={checkboxValues.thirteenDigitM2mReport}
//       onChange={() => handleCheckboxChange("thirteenDigitM2mReport")}
//     />
//     <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//       13 Digit M2M Report
//     </label>


//   </div>


//     <div className="col-4 d-flex align-items-center">
//      <input
//       type="checkbox"
//       name="simInventoryReport"
//       className="form-check-input me-2 "
//       style={{ transform: "scale(0.9)" }}
//       checked={checkboxValues.simInventoryReport}
//       onChange={() => handleCheckboxChange("simInventoryReport")}
//     />
//     <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//      Sim Inventory
//     </label>
//     </div>
// </div>

//     <div className="row m-2 mt-3">
//                       <div className="col-4 d-flex align-items-center">
//                         <input
//                         name="simSwapReport"
//                           type="checkbox"
//                           className="form-check-input me-2"
//                           style={{ transform: "scale(0.9)" }}
//                           checked={checkboxValues.simSwapReport}
//                           onChange={() => handleCheckboxChange("simSwapReport")}
//                         />
//                         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//                          Sim Swap Report
//                         </label>
//                       </div>
//                       <div className="col-4 d-flex align-items-center">
//                         <input
//                           type="checkbox"
//                           name="fancySaleReport"
//                           className="form-check-input me-2"
//                           style={{ transform: "scale(0.9)" }}
//                           checked={checkboxValues.fancySaleReport}
//                           onChange={() => handleCheckboxChange("fancySaleReport")}
//                         />
//                         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//                          Vanity Sales Reports
//                         </label>
//                       </div>
                  
//                     </div>

// {/* Buttons */}
// <div className="text-center mt-3">
//   <button
//     type="submit"
//     className="px-3 py-1 text-white border-0 rounded"
//     style={{ backgroundColor: "#fc692a" }}
//   >
//     Submit
//   </button>
//   <button
//     type="button"
//     className="px-3 ms-3 py-1 text-white border-0 rounded"
//     style={{ backgroundColor: "#fc692a" }}
//      onClick={handleClick}
//   >
//     Cancel
//   </button>
// </div>


//                   {/* Add other reports same as before */}
//                 </div>
                

//                 {/* Popup */}
//                 {showPopup && (
//                   <div className="popup mt-5" style={{ width: "370px", marginLeft: "-90px" }}>
//                     <div
//                       className="popup-content d-flex justify-content-center align-items-center"
//                       style={{
//                         boxShadow: "10px 40px 10px rgba(0, 0, 0, 0.1)",
//                         border: "1px solid #fc692a",
//                       }}
//                     >
//                       <p>{message}</p>
//                       <button
//                         className="border-0 rounded text-white m-3"
//                         onClick={handleOkPopup}
//                         style={{
//                           backgroundColor: "#fc692a",
//                           padding: "5px 15px",
//                         }}
//                       >
//                         OK
//                       </button>
//                     </div>
//                   </div>
//                 )}
//               </form>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );

// }

// if (roleid == "3") {
//   return (
//     <div className="container" style={{ marginTop: "50px", marginLeft: "140px" }}>
//       <div className="row justify-content-center">
//         <div className="col-lg-12">
//           <div className="card shadow border rounded">
//             <div className="card-body p-4">
//               <h4 className="card-title text-center mb-4 rep-name">
//                 Reports Modify Screen Permissions
//               </h4>

//               <form autoComplete="off" onSubmit={submitHandler}>
//              <div className="card mt-2" style={{ background: "#f2f2f2", paddingBottom: "10px" }}>
//     {/* ✅ 1st Row */}
//     <div className="row m-2">
//       {/* 1️⃣ Category Wise Active POS */}
//       <div className="col-4 d-flex align-items-center">
//         <input
//           type="checkbox"
//           name="categoryWiseActivePosStatus"
//           className="form-check-input me-2"
//           style={{ transform: "scale(0.9)" }}
//           checked={checkboxValues.categoryWiseActivePosStatus}
//           onChange={() => handleCheckboxChange("categoryWiseActivePosStatus")}
//         />
//         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//           Category Wise Active POS
//         </label>
//       </div>

//       {/* 2️⃣ Channel Wise Report */}
//       <div className="col-4 d-flex align-items-center">
//         <input
//           type="checkbox"
//           name="channelWiseReport"
//           className="form-check-input me-2"
//           style={{ transform: "scale(0.9)" }}
//           checked={checkboxValues.channelWiseReport}
//           onChange={() => handleCheckboxChange("channelWiseReport")}
//         />
//         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//           Channel Wise Report
//         </label>
//       </div>

//       {/* 3️⃣ Dealer Status Report */}
//       <div className="col-4 d-flex align-items-center">
//         <input
//           type="checkbox"
//           name="dealerStatusReport"
//           className="form-check-input me-2"
//           style={{ transform: "scale(0.9)" }}
//           checked={checkboxValues.dealerStatusReport}
//           onChange={() => handleCheckboxChange("dealerStatusReport")}
//         />
//         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//           Dealer Status Report
//         </label>
//       </div>
//     </div>

//     {/* Reports Permissions Section */}
//     <div className="row m-2 mt-3">
//       {/* Dealer Creation Report */}
//       <div className="col-4 d-flex align-items-center">
//         <input
//           type="checkbox"
//         name="dealerCreationReport"
//           className="form-check-input me-2"
//           style={{ transform: "scale(0.9)" }}
//           checked={checkboxValues.dealerCreationReport}
//           onChange={() => handleCheckboxChange("dealerCreationReport")}
//         />
//         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//           Dealer Creation Report
//         </label>
//       </div>

//       {/* Epin Report */}
//       <div className="col-4 d-flex align-items-center">
//         <input
//           type="checkbox"
//           name="epinReport"
//           className="form-check-input me-2"
//           style={{ transform: "scale(0.9)" }}
//           checked={checkboxValues.epinReport}
//           onChange={() => handleCheckboxChange("epinReport")}
//         />
//         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//           Epin Report
//         </label>
//       </div>

//       {/* FRC/STV Channel Report */}
//       <div className="col-4 d-flex align-items-center">
//         <input
//           type="checkbox"
//           name="frcStvChannelReport"
//           className="form-check-input me-2"
//           style={{ transform: "scale(0.9)" }}
//           checked={checkboxValues.frcStvChannelReport}
//           onChange={() => handleCheckboxChange("frcStvChannelReport")}
//         />
//         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//           FRC/STV Channel Report
//         </label>
//       </div>
//     </div>

//     {/* FRC/STV Report, Low Balance Report, MNP Commission Report */}
//     <div className="row m-2 mt-3">
//       <div className="col-4 d-flex align-items-center">
//         <input
//           type="checkbox"
//           name="frcStvReport"
//           className="form-check-input me-2"
//           style={{ transform: "scale(0.9)" }}
//           checked={checkboxValues.frcStvReport}
//           onChange={() => handleCheckboxChange("frcStvReport")}
//         />
//         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//           FRC/STV Report
//         </label>
//       </div>

//       <div className="col-4 d-flex align-items-center">
//         <input
//           type="checkbox"
//           name="lowBalanceReport"
//           className="form-check-input me-2"
//           style={{ transform: "scale(0.9)" }}
//           checked={checkboxValues.lowBalanceReport}
//           onChange={() => handleCheckboxChange("lowBalanceReport")}
//         />
//         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//           Low Balance Report
//         </label>
//       </div>

//       <div className="col-4 d-flex align-items-center">
//         <input
//           type="checkbox"
//           name="mnpCommissionReport"
//           className="form-check-input me-2"
//           style={{ transform: "scale(0.9)" }}
//           checked={checkboxValues.mnpCommissionReport}
//           onChange={() => handleCheckboxChange("mnpCommissionReport")}
//         />
//         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//           MNP Commission Report
//         </label>
//       </div>
//     </div>

//     {/* MNP Report, Portal Transaction Report, PV/STV Report */}
//     <div className="row m-2 mt-3">
//       <div className="col-4 d-flex align-items-center">
//         <input
//           type="checkbox"
//           name="mnpReport"
//           className="form-check-input me-2"
//           style={{ transform: "scale(0.9)" }}
//           checked={checkboxValues.mnpReport}
//           onChange={() => handleCheckboxChange("mnpReport")}
//         />
//         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//           MNP Report
//         </label>
//       </div>

//       <div className="col-4 d-flex align-items-center">
//         <input
//           type="checkbox"
//           name="pvStvReport"
//           className="form-check-input me-2"
//           style={{ transform: "scale(0.9)" }}
//           checked={checkboxValues.pvStvReport}
//           onChange={() => handleCheckboxChange("pvStvReport")}
//         />
//         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//           PV/STV Report
//         </label>
//       </div>

//       <div className="col-4 d-flex align-items-center">
//         <input
//           type="checkbox"
//           name="salesReport"
//           className="form-check-input me-2"
//           style={{ transform: "scale(0.9)" }}
//           checked={checkboxValues.salesReport}
//           onChange={() => handleCheckboxChange("salesReport")}
//         />
//         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//           Sales Report
//         </label>
//       </div>
//     </div>

//     {/* Stock Allocation Report, Sales Reconciliation Report, Top Performer Report */}
//     <div className="row m-2 mt-3">
//       <div className="col-4 d-flex align-items-center">
//         <input
//           type="checkbox"
//           name="salesReconciliationReport"
//           className="form-check-input me-2"
//           style={{ transform: "scale(0.9)" }}
//           checked={checkboxValues.salesReconciliationReport}
//           onChange={() => handleCheckboxChange("salesReconciliationReport")}
//         />
//         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//           Sales Reconciliation Report
//         </label>
//       </div>

//       <div className="col-4 d-flex align-items-center">
//         <input
//           type="checkbox"
//           name="topPerformerReport"
//           className="form-check-input me-2"
//           style={{ transform: "scale(0.9)" }}
//           checked={checkboxValues.topPerformerReport}
//           onChange={() => handleCheckboxChange("topPerformerReport")}
//         />
//         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//           Top Performer Report
//         </label>
//       </div>

//       <div className="col-4 d-flex align-items-center">
//         <input
//           type="checkbox"
//           name="walletPassbookReport"
//           className="form-check-input me-2"
//           style={{ transform: "scale(0.9)" }}
//           checked={checkboxValues.walletPassbookReport}
//           onChange={() => handleCheckboxChange("walletPassbookReport")}
//         />
//         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//           Wallet Passbook Report
//         </label>
//       </div>
//     </div>

//     {/* Wallet Adjustment Report, 13 Digit M2M Report */}
//     <div className="row m-2 mt-3">
//       <div className="col-4 d-flex align-items-center">
//         <input
//           type="checkbox"
//           name="walletAdjustmentReport"
//           className="form-check-input me-2"
//           style={{ transform: "scale(0.9)" }}
//           checked={checkboxValues.walletAdjustmentReport}
//           onChange={() => handleCheckboxChange("walletAdjustmentReport")}
//         />
//         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//           Wallet Adjustment Report
//         </label>
//       </div>

//       <div className="col-4 d-flex align-items-center">
//         <input
//           type="checkbox"
//           name="thirteenDigitM2mReport"
//           className="form-check-input me-2"
//           style={{ transform: "scale(0.9)" }}
//           checked={checkboxValues.thirteenDigitM2mReport}
//           onChange={() => handleCheckboxChange("thirteenDigitM2mReport")}
//         />
//         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//           13 Digit M2M Report
//         </label>
//       </div>
//     </div>

//         <div className="row m-2 mt-3">
//                       <div className="col-4 d-flex align-items-center">
//                         <input
//                         name="simSwapReport"
//                           type="checkbox"
//                           className="form-check-input me-2"
//                           style={{ transform: "scale(0.9)" }}
//                           checked={checkboxValues.simSwapReport}
//                           onChange={() => handleCheckboxChange("simSwapReport")}
//                         />
//                         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//                          Sim Swap Report
//                         </label>
//                       </div>
//                       <div className="col-4 d-flex align-items-center">
//                         <input
//                           type="checkbox"
//                           name="fancySaleReport"
//                           className="form-check-input me-2"
//                           style={{ transform: "scale(0.9)" }}
//                           checked={checkboxValues.fancySaleReport}
//                           onChange={() => handleCheckboxChange("fancySaleReport")}
//                         />
//                         <label className="form-label mb-0" style={{ fontSize: "0.9rem" }}>
//                          Vanity Sales Report
//                         </label>
//                       </div>
                  
//                     </div>

//     {/* Buttons */}
//     <div className="text-center mt-3">
//       <button
//         type="submit"
//         className="px-3 py-1 text-white border-0 rounded"
//         style={{ backgroundColor: "#fc692a" }}
//       >
//         Submit
//       </button>
//       <button
//         type="button"
//         className="px-3 ms-3 py-1 text-white border-0 rounded"
//         style={{ backgroundColor: "#fc692a" }}
//         onClick={handleClick}
//       >
//         Cancel
//       </button>
//     </div>
//   </div>
                

//                 {/* Popup */}
//                 {showPopup && (
//                   <div className="popup mt-5" style={{ width: "370px", marginLeft: "-90px" }}>
//                     <div
//                       className="popup-content d-flex justify-content-center align-items-center"
//                       style={{
//                         boxShadow: "10px 40px 10px rgba(0, 0, 0, 0.1)",
//                         border: "1px solid #fc692a",
//                       }}
//                     >
//                       <p>{message}</p>
//                       <button
//                         className="border-0 rounded text-white m-3"
//                         onClick={handleOkPopup}
//                         style={{
//                           backgroundColor: "#fc692a",
//                           padding: "5px 15px",
//                         }}
//                       >
//                         OK
//                       </button>
//                     </div>
//                   </div>
//                 )}
//               </form>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
// }



// export default ModifyUserScreenPermission;









import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getRouterUrl } from '../components/configloader';
import Sidebar from "../components/sidebar/Sidebar";

const ModifyUserScreenPermission = () => {
  const location = useLocation();
  const navigate = useNavigate();
  let hrmsId = localStorage.getItem('hrmsId');
  let username = localStorage.getItem('username');
  let roleid = Number(localStorage.getItem("role_Id"));
  
  // 🟢 API data passed via navigation state
  const { apiData } = location.state;
  const mod = apiData.data;
  const [routerUrl, setRouterUrl] = useState("");

  // Common styles
  const containerStyle = {
    marginLeft: "40px",
    marginTop: "60px",
    padding: "20px",
    height: "calc(100vh - 90px)",
    width: "100%",
    overflow: "auto"
  };

  const cardStyle = {
    borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    border: "none",
    padding: "24px",
    backgroundColor: "#ffffff"
  };

  const headerStyle = {
    color: "#333",
    fontSize: "24px",
    fontWeight: "600",
    marginBottom: "24px",
    borderBottom: "2px solid #fc692a",
    paddingBottom: "12px",
    display: "inline-block"
  };

  const labelStyle = {
    fontWeight: "500",
    color: "#555",
    fontSize: "14px"
  };

  const checkboxContainerStyle = {
    backgroundColor: "#f8f9fa",
    borderRadius: "12px",
    padding: "20px",
    marginTop: "20px",
    border: "1px solid #e9ecef"
  };

  const checkboxGridStyle = {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    marginTop: "15px"
  };

  const checkboxItemStyle = {
    display: "flex",
    alignItems: "center",
    width: "calc(33.33% - 14px)",
    minWidth: "200px",
    flexShrink: 0
  };

  const checkboxLabelStyle = {
    marginLeft: "8px",
    fontSize: "14px",
    color: "#495057",
    cursor: "pointer"
  };

  const buttonStyle = {
    backgroundColor: "#fc692a",
    color: "white",
    border: "none",
    borderRadius: "8px",
    padding: "10px 30px",
    fontSize: "16px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.3s ease"
  };

  const cancelButtonStyle = {
    ...buttonStyle,
    backgroundColor: "#fc692a",
    marginLeft: "15px"
  };

  const popupStyle = {
    position: "fixed",
    top: "50%",
    left: "60%",
    transform: "translate(-50%, -50%)",
    zIndex: 1000,
    width: "350px"
  };

  const popupContentStyle = {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
    border: "2px solid #fc692a",
    textAlign: "center"
  };

  const popupButtonStyle = {
    backgroundColor: "#fc692a",
    color: "white",
    border: "none",
    borderRadius: "6px",
    padding: "8px 30px",
    marginTop: "15px",
    cursor: "pointer",
    fontWeight: "500"
  };

  useEffect(() => {
    const fetchRouterUrl = async () => {
      try {
        const url = await getRouterUrl();
        setRouterUrl(url);
      } catch (error) {
        console.error("Error fetching base URL:", error);
      }
    };
    fetchRouterUrl();
  }, []);

  // 🟢 Initialize checkbox values with data from API
  const [checkboxValues, setCheckboxValues] = useState({
    hrmsId: mod.hrmsId || "",
    username: mod.username,
    categoryWiseActivePosStatus: mod.categoryWiseActivePosStatus === 1,
    channelWiseReport: mod.channelWiseReport === 1,
    dealerStatusReport: mod.dealerStatusReport === 1,
    dealerCreationReport: mod.dealerCreationReport === 1,
    epinReport: mod.epinReport === 1,
    frcStvChannelReport: mod.frcStvChannelReport === 1,
    frcStvReport: mod.frcStvReport === 1,
    lowBalanceReport: mod.lowBalanceReport === 1,
    mnpCommissionReport: mod.mnpCommissionReport === 1,
    mnpReport: mod.mnpReport === 1,
    portalTransactionReport: mod.portalTransactionReport === 1,
    pvStvReport: mod.pvStvReport === 1,
    stockAllocationReport: mod.stockAllocationReport === 1,
    salesReport: mod.salesReport === 1,
    salesReconciliationReport: mod.salesReconciliationReport === 1,
    selfcareAppReport: mod.selfcareAppReport === 1,
    topPerformerReport: mod.topPerformerReport === 1,
    walletPassbookReport: mod.walletPassbookReport === 1,
    walletAdjustmentReport: mod.walletAdjustmentReport === 1,
    thirteenDigitM2mReport: mod.thirteenDigitM2mReport === 1,
    simInventoryReport: mod.simInventoryReport === 1,
    simSwapReport: mod.simSwapReport === 1,
    fancySaleReport: mod.fancySaleReport === 1,
  });

  const [message, setMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  // 🟢 Toggle checkbox change
  const handleCheckboxChange = (field) => {
    setCheckboxValues((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  // 🟢 Submit handler
  const submitHandler = async (e) => {
    e.preventDefault();

    const requestBody = {
      hrmsId: checkboxValues.hrmsId,
      updatedBy: username,
      categoryWiseActivePosStatus: checkboxValues.categoryWiseActivePosStatus ? 1 : 0,
      channelWiseReport: checkboxValues.channelWiseReport ? 1 : 0,
      dealerStatusReport: checkboxValues.dealerStatusReport ? 1 : 0,
      dealerCreationReport: checkboxValues.dealerCreationReport ? 1 : 0,
      epinReport: checkboxValues.epinReport ? 1 : 0,
      frcStvChannelReport: checkboxValues.frcStvChannelReport ? 1 : 0,
      frcStvReport: checkboxValues.frcStvReport ? 1 : 0,
      lowBalanceReport: checkboxValues.lowBalanceReport ? 1 : 0,
      mnpCommissionReport: checkboxValues.mnpCommissionReport ? 1 : 0,
      mnpReport: checkboxValues.mnpReport ? 1 : 0,
      portalTransactionReport: checkboxValues.portalTransactionReport ? 1 : 0,
      pvStvReport: checkboxValues.pvStvReport ? 1 : 0,
      stockAllocationReport: checkboxValues.stockAllocationReport ? 1 : 0,
      salesReport: checkboxValues.salesReport ? 1 : 0,
      salesReconciliationReport: checkboxValues.salesReconciliationReport ? 1 : 0,
      selfcareAppReport: checkboxValues.selfcareAppReport ? 1 : 0,
      topPerformerReport: checkboxValues.topPerformerReport ? 1 : 0,
      walletPassbookReport: checkboxValues.walletPassbookReport ? 1 : 0,
      walletAdjustmentReport: checkboxValues.walletAdjustmentReport ? 1 : 0,
      thirteenDigitM2mReport: checkboxValues.thirteenDigitM2mReport ? 1 : 0,
      simInventoryReport: checkboxValues.simInventoryReport ? 1 : 0,
      simSwapReport: checkboxValues.simSwapReport ? 1 : 0,
      fancySaleReport: checkboxValues.fancySaleReport ? 1 : 0,
    };

    try {
      const response = await fetch(
        `${routerUrl}/ctopup-api-reports/modifyreportpermissions/${checkboxValues.hrmsId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(requestBody),
        }
      );

      const data = await response.json();
      setMessage(data.message || "Permissions updated successfully");
      setShowPopup(true);
    } catch (error) {
      console.error("Error updating permissions:", error);
      setMessage("Something went wrong. Please try again.");
      setShowPopup(true);
    }
  };

  const handleClick = () => {
    window.location.href = "/ModifyPermissions";
  };

  const handleOkPopup = () => {
    setShowPopup(false);
    navigate(-1);
  };

  // Reports Permissions Component
  const ReportsPermissions = () => (
    <div style={checkboxContainerStyle}>
      <h5 style={{ color: '#fc692a', marginBottom: '20px', fontWeight: '600' ,}}>Reports Permissions</h5>
      
      <div style={checkboxGridStyle}>
        {/* Row 1 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="categoryWiseActivePosStatus"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px", accentColor: "#fc692a" }}
            checked={checkboxValues.categoryWiseActivePosStatus}
            onChange={() => handleCheckboxChange("categoryWiseActivePosStatus")}
          />
          <label style={checkboxLabelStyle} htmlFor="categoryWiseActivePosStatus">
            Category Wise Active POS
          </label>
        </div>

        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="channelWiseReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px", accentColor: "#fc692a" }}
            checked={checkboxValues.channelWiseReport}
            onChange={() => handleCheckboxChange("channelWiseReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="channelWiseReport">
            Channel Wise Report
          </label>
        </div>

        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="dealerStatusReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px", accentColor: "#fc692a" }}
            checked={checkboxValues.dealerStatusReport}
            onChange={() => handleCheckboxChange("dealerStatusReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="dealerStatusReport">
            Dealer Status Report
          </label>
        </div>

        {/* Row 2 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="dealerCreationReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px", accentColor: "#fc692a" }}
            checked={checkboxValues.dealerCreationReport}
            onChange={() => handleCheckboxChange("dealerCreationReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="dealerCreationReport">
            Dealer Creation Report
          </label>
        </div>

        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="epinReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px", accentColor: "#fc692a" }}
            checked={checkboxValues.epinReport}
            onChange={() => handleCheckboxChange("epinReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="epinReport">
            Epin Report
          </label>
        </div>

        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="frcStvChannelReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px", accentColor: "#fc692a" }}
            checked={checkboxValues.frcStvChannelReport}
            onChange={() => handleCheckboxChange("frcStvChannelReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="frcStvChannelReport">
            FRC/STV Channel Report
          </label>
        </div>

        {/* Row 3 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="frcStvReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px", accentColor: "#fc692a" }}
            checked={checkboxValues.frcStvReport}
            onChange={() => handleCheckboxChange("frcStvReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="frcStvReport">
            FRC/STV Report
          </label>
        </div>

        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="lowBalanceReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px", accentColor: "#fc692a" }}
            checked={checkboxValues.lowBalanceReport}
            onChange={() => handleCheckboxChange("lowBalanceReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="lowBalanceReport">
            Low Balance Report
          </label>
        </div>

        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="mnpCommissionReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px", accentColor: "#fc692a" }}
            checked={checkboxValues.mnpCommissionReport}
            onChange={() => handleCheckboxChange("mnpCommissionReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="mnpCommissionReport">
            MNP Commission Report
          </label>
        </div>

        {/* Row 4 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="mnpReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px", accentColor: "#fc692a" }}
            checked={checkboxValues.mnpReport}
            onChange={() => handleCheckboxChange("mnpReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="mnpReport">
            MNP Report
          </label>
        </div>

        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="portalTransactionReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px", accentColor: "#fc692a" }}
            checked={checkboxValues.portalTransactionReport}
            onChange={() => handleCheckboxChange("portalTransactionReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="portalTransactionReport">
            Portal Transaction Report
          </label>
        </div>

        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="pvStvReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px", accentColor: "#fc692a" }}
            checked={checkboxValues.pvStvReport}
            onChange={() => handleCheckboxChange("pvStvReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="pvStvReport">
            PV/STV Report
          </label>
        </div>

        {/* Row 5 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="stockAllocationReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px", accentColor: "#fc692a" }}
            checked={checkboxValues.stockAllocationReport}
            onChange={() => handleCheckboxChange("stockAllocationReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="stockAllocationReport">
            Stock Allocation Report
          </label>
        </div>

        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="salesReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px", accentColor: "#fc692a" }}
            checked={checkboxValues.salesReport}
            onChange={() => handleCheckboxChange("salesReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="salesReport">
            Sales Report
          </label>
        </div>

        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="salesReconciliationReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px", accentColor: "#fc692a" }}
            checked={checkboxValues.salesReconciliationReport}
            onChange={() => handleCheckboxChange("salesReconciliationReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="salesReconciliationReport">
            Sales Reconciliation Report
          </label>
        </div>

        {/* Row 6 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="selfcareAppReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px", accentColor: "#fc692a" }}
            checked={checkboxValues.selfcareAppReport}
            onChange={() => handleCheckboxChange("selfcareAppReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="selfcareAppReport">
            SelfCare App Report
          </label>
        </div>

        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="topPerformerReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px", accentColor: "#fc692a" }}
            checked={checkboxValues.topPerformerReport}
            onChange={() => handleCheckboxChange("topPerformerReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="topPerformerReport">
            Top Performer Report
          </label>
        </div>

        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="walletPassbookReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px", accentColor: "#fc692a" }}
            checked={checkboxValues.walletPassbookReport}
            onChange={() => handleCheckboxChange("walletPassbookReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="walletPassbookReport">
            Wallet Passbook Report
          </label>
        </div>

        {/* Row 7 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="walletAdjustmentReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px", accentColor: "#fc692a" }}
            checked={checkboxValues.walletAdjustmentReport}
            onChange={() => handleCheckboxChange("walletAdjustmentReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="walletAdjustmentReport">
            Wallet Adjustment Report
          </label>
        </div>

        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="thirteenDigitM2mReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px", accentColor: "#fc692a" }}
            checked={checkboxValues.thirteenDigitM2mReport}
            onChange={() => handleCheckboxChange("thirteenDigitM2mReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="thirteenDigitM2mReport">
            13 Digit M2M Report
          </label>
        </div>

        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="simInventoryReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px", accentColor: "#fc692a" }}
            checked={checkboxValues.simInventoryReport}
            onChange={() => handleCheckboxChange("simInventoryReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="simInventoryReport">
            Sim Inventory Report
          </label>
        </div>

        {/* Row 8 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="simSwapReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px", accentColor: "#fc692a" }}
            checked={checkboxValues.simSwapReport}
            onChange={() => handleCheckboxChange("simSwapReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="simSwapReport">
            Sim Swap Report
          </label>
        </div>

        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="fancySaleReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px", accentColor: "#fc692a" }}
            checked={checkboxValues.fancySaleReport}
            onChange={() => handleCheckboxChange("fancySaleReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="fancySaleReport">
            Vanity Sales Report
          </label>
        </div>
      </div>
    </div>
  );

  return (
    <div style={containerStyle}>
      <Sidebar />
      <div className="row justify-content-center">
        <div className="col-lg-11">
          <div style={cardStyle}>
            <h3 style={headerStyle}>Reports Modify Screen Permissions</h3>

            <form onSubmit={submitHandler} autoComplete="off">
              <ReportsPermissions />

              <div className="text-center mt-4">
                <button
                  type="submit"
                  style={buttonStyle}
                  onMouseEnter={(e) => e.target.style.backgroundColor = "#e05a1f"}
                  onMouseLeave={(e) => e.target.style.backgroundColor = "#fc692a"}
                >
                  Submit
                </button>
                <button
                  type="button"
                  style={cancelButtonStyle}
                  onClick={handleClick}
                  onMouseEnter={(e) => e.target.style.backgroundColor = "#e05a1f"}
                  onMouseLeave={(e) => e.target.style.backgroundColor = "#fc692a"}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Popup */}
      {showPopup && (
        <div style={popupStyle}>
          <div style={popupContentStyle}>
            <p style={{ margin: 0, fontSize: "16px", color: "#333" }}>{message}</p>
            <button style={popupButtonStyle} onClick={handleOkPopup}>
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ModifyUserScreenPermission;
