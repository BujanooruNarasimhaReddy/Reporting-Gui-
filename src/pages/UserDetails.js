// import React, { useEffect, useState } from "react";
// import "../App.css";


// import { getRouterUrl,getDburl } from '../components/configloader';
// // libraries for export
// import jsPDF from "jspdf";
// import "jspdf-autotable";

// function UserDetails() {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [routerUrl, setRouterUrl] = useState("");
//     const [dbUrl, setDbUrl] = useState("");
//    useEffect(() => {
//      const fetchRouterUrl = async () => {
//        try {
//          const url = await getRouterUrl();
//           const dbUrl = await getDburl();
//                setRouterUrl(url);
//                setDbUrl(dbUrl);
//        } catch (error) {
//          console.error("Error fetching base URL:", error);
//        }
//      };
  
//      fetchRouterUrl();
//       fetchUserDetails();
//    }, [routerUrl]);
//   // Fetch user details from API

//     const fetchUserDetails = async () => {
//       try {
//         console.log("url ",routerUrl)
//         const res = await fetch(`${routerUrl}/ctopup-api-reports/getUsers`);
//         const data = await res.json();

//         if (data && data.length > 0) {
//           setUsers(data);
//         }
//       } catch (error) {
//         console.error("Error fetching users:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//   // ✅ Export to CSV
//   const exportToCSV = () => {
//     const headers = [
//       "User ID,Username,Mobile,First Name,Last Name,Address,Status,Circle,SSA,Email,Last Login",
//     ];
//     const rows = users.map((u) =>
//       [
//         u.userId,
//         u.username,
//         u.mobileNumber,
//         u.firstName,
//         u.lastName,
//         u.designation,
//         u.email,
//         u.address,
//         u.status === 1 ? "Active" : "Inactive",
//         u.zone,
//         u.circle,
//         u.ssa,
//       ].join(",")
//     );

//     const csvContent = [headers, ...rows].join("\n");
//     const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
//     const url = URL.createObjectURL(blob);

//     const link = document.createElement("a");
//     link.href = url;
//     link.setAttribute("download", "UserDetails.csv");
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   // ✅ Export to PDF
// const exportToPDF = () => {
//   // ✅ Landscape to fit wide tables
//   const doc = new jsPDF("landscape");

//   const subtitleHeight = 10;
//   const totalHeadingHeight = 45 + subtitleHeight;

//   doc.text("User Details List", 14, 10);

//   const tableColumn = [
//     "User ID",
//     "Username",
//     "Mobile",
//     "First Name",
//     "Last Name",
//     "Designation",
//     "Email",
//     "Address",
//     "Status",
//     "Zone",
//     "Circle",
//     "Ssa",
//   ];

//   const tableRows = users.map((u) => [
//     u.userId,
//     u.username,
//     u.mobileNumber,
//     u.firstName,
//     u.lastName,
//     u.designation,
//     u.email,
//     u.address,
//     u.status === 1 ? "Active" : "Inactive",
//     u.zone,
//     u.circle,
//     u.ssa,
//   ]);

//   doc.autoTable({
//     head: [tableColumn],
//     body: tableRows,
//     startY: totalHeadingHeight,
//     margin: { top: 0 },
//     styles: {
//       fontSize: 6,
//       cellPadding: 3,
//       lineWidth: 0.1,
//       lineColor: [0, 0, 0],
//     },
//     headStyles: {
//       fillColor: [245, 107, 15],
//       textColor: [255, 255, 255],
//       lineWidth: 0.1,
//       lineColor: [0, 0, 0],
//     },
//     bodyStyles: {
//       lineWidth: 0.1,
//       lineColor: [0, 0, 0],
//     },
//     theme: 'grid',
//   });

//   // ✅ Save / download file
//   doc.save("UserDetails.pdf");
// };




//   return (
//     <div className="container" style={{ marginTop: "80px", marginLeft: "140px" }}>
//       <div className="row justify-content-center">
//         <div className="col-lg-12">
//           <div className="card shadow border rounded">
//             <div className="card-body p-4">
//               <h4 className="card-title text-center mb-4 rep-name">
//                 User Details List
//               </h4>

//               {/* Export Buttons */}
//               <div className="text-end mb-3">
//                 <button
//                   className="btn btn-sm me-2"
//                   style={{ backgroundColor: "#fc692a", color: "white" }}
//                   onClick={exportToCSV}
//                 >
//                   Export CSV
//                 </button>
//                 <button
//                   className="btn btn-sm"
//                   style={{ backgroundColor: "#fc692a", color: "white" }}
//                   onClick={exportToPDF}
//                 >
//                   Export PDF
//                 </button>
//               </div>

//               {loading ? (
//                 <p className="text-center">Loading...</p>
//               ) : (
//                 <div className="mt-4 table-responsive">
//                   <table className="table table-bordered table-striped">
//             <thead style={{ backgroundColor: "#fc692a" }}>
//   <tr>
//     <th>UserID</th>
//     <th >Username</th>
//     <th>Mobile</th>
//     <th>First Name</th>
//     <th>Last Name</th>
//         <th >Desgination</th>
//            <th >Email</th>
//     <th >Address</th>
//     <th >Status</th>
//        <th >Zone</th>
//     <th >Circle</th>
//     <th >SSA</th>
 

//   </tr>
// </thead>
//                     <tbody>
//                       {users.map((user) => (
//                         <tr key={user.userId}>
//                           <td>{user.userId}</td>
//                           <td>{user.username}</td>
//                           <td>{user.mobileNumber}</td>
//                           <td>{user.firstName}</td>
//                           <td>{user.lastName}</td>
//                           <td>{user.designation || "N/A"}</td>
//                           <td>{user.email || "N/A"}</td>
//                           <td>{user.address}</td>
//                           <td>{user.status === 1 ? "Active" : "Inactive"}</td>
//                               <td>{user.zone}</td>
//                           <td>{user.circle}</td>
//                           <td>{user.ssa || "N/A"}</td>
                      
                
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               )}
             
//             </div>
          
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default UserDetails;
















import React, { useEffect, useState } from "react";
import "../App.css";
import { getRouterUrl, getDburl } from '../components/configloader';
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function UserDetails() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [routerUrl, setRouterUrl] = useState("");
  const [dbUrl, setDbUrl] = useState("");

  useEffect(() => {
    const fetchRouterUrl = async () => {
      try {
        const url = await getRouterUrl();
        const dbUrl = await getDburl();
        setRouterUrl(url);
        setDbUrl(dbUrl);
      } catch (error) {
        console.error("Error fetching base URL:", error);
      }
    };

    fetchRouterUrl();
  }, []);

  // Fetch user details from API
  useEffect(() => {
    if (routerUrl) {
      fetchUserDetails();
    }
  }, [routerUrl]);

  const fetchUserDetails = async () => {
    try {
      console.log("url ", routerUrl)
      const res = await fetch(`${routerUrl}/ctopup-api-reports/getUsers`);
      const data = await res.json();

      if (data && data.length > 0) {
        setUsers(data);
      }
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Export to CSV
  const exportToCSV = () => {
    const headers = [
      "User ID,Username,Mobile,First Name,Last Name,Designation,Email,Address,Status,Zone,Circle,SSA",
    ];
    const rows = users.map((u) =>
      [
        u.userId,
        u.username,
        u.mobileNumber,
        u.firstName,
        u.lastName,
        u.designation || "N/A",
        u.email || "N/A",
        u.address,
        u.status === 1 ? "Active" : "Inactive",
        u.zone || "N/A",
        u.circle || "N/A",
        u.ssa || "N/A",
      ].join(",")
    );

    const csvContent = [headers, ...rows].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "UserDetails.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // ✅ Export to PDF
  const exportToPDF = () => {
    // Create new jsPDF instance
    const doc = new jsPDF("landscape");

    // Add title
    doc.setFontSize(16);
    doc.setTextColor(51, 51, 51);
    doc.text("User Details List", 14, 15);

    // Define table columns
    const tableColumn = [
      "User ID",
      "Username",
      "Mobile",
      "First Name",
      "Last Name",
      "Designation",
      "Email",
      "Address",
      "Status",
      "Zone",
      "Circle",
      "SSA",
    ];

    // Define table rows
    const tableRows = users.map((u) => [
      u.userId?.toString() || "",
      u.username || "",
      u.mobileNumber || "",
      u.firstName || "",
      u.lastName || "",
      u.designation || "N/A",
      u.email || "N/A",
      u.address || "",
      u.status === 1 ? "Active" : "Inactive",
      u.zone || "N/A",
      u.circle || "N/A",
      u.ssa || "N/A",
    ]);

    // Generate table using autoTable
    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 25,
      margin: { top: 20 },
      styles: {
        fontSize: 7,
        cellPadding: 3,
        lineWidth: 0.1,
        lineColor: [0, 0, 0],
        overflow: 'linebreak',
        cellWidth: 'wrap',
      },
      headStyles: {
        fillColor: [252, 105, 42],
        textColor: [255, 255, 255],
        lineWidth: 0.1,
        lineColor: [0, 0, 0],
        fontStyle: 'bold',
        halign: 'center',
      },
      bodyStyles: {
        lineWidth: 0.1,
        lineColor: [0, 0, 0],
      },
      alternateRowStyles: {
        fillColor: [249, 249, 249],
      },
      columnStyles: {
        0: { cellWidth: 15 },
        1: { cellWidth: 20 },
        2: { cellWidth: 20 },
        3: { cellWidth: 20 },
        4: { cellWidth: 20 },
        5: { cellWidth: 20 },
        6: { cellWidth: 30 },
        7: { cellWidth: 25 },
        8: { cellWidth: 15 },
        9: { cellWidth: 15 },
        10: { cellWidth: 15 },
        11: { cellWidth: 15 },
      },
      theme: 'grid',
      tableWidth: 'auto',
    });

    // Save the PDF
    doc.save("UserDetails.pdf");
  };

  // Styles for enhanced UI
  const containerStyle = {
    marginLeft: "70px",
    marginTop: "45px",
    padding: "20px",
    height: "calc(100vh - 90px)",
    overflow: "auto"
  };

  const cardStyle = {
    borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    border: "none",
    backgroundColor: "#ffffff"
  };

  const cardBodyStyle = {
    padding: "24px"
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

  const exportButtonStyle = {
    backgroundColor: "#fc692a",
    color: "white",
    border: "none",
    borderRadius: "6px",
    padding: "8px 16px",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.3s ease",
    marginLeft: "10px"
  };

  const tableContainerStyle = {
    marginTop: "20px",
    borderRadius: "8px",
    overflow: "auto",
    maxHeight: "calc(100vh - 280px)",
    border: "1px solid #e0e0e0"
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "separate",
    borderSpacing: "0",
    fontSize: "14px"
  };

  const tableHeaderStyle = {
    backgroundColor: "#fc692a",
    color: "white",
    position: "sticky",
    top: "0",
    zIndex: "10"
  };

  const thStyle = {
    padding: "12px 15px",
    textAlign: "left",
    fontWeight: "600",
    whiteSpace: "nowrap"
  };

  const tdStyle = {
    padding: "10px 15px",
    borderBottom: "1px solid #e0e0e0",
    whiteSpace: "nowrap"
  };

  const loadingStyle = {
    textAlign: "center",
    padding: "40px",
    fontSize: "16px",
    color: "#666"
  };

  const statusActiveStyle = {
    backgroundColor: "#d4edda",
    color: "#155724",
    padding: "5px 10px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "500",
    display: "inline-block"
  };

  const statusInactiveStyle = {
    backgroundColor: "#f8d7da",
    color: "#721c24",
    padding: "5px 10px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "500",
    display: "inline-block"
  };

  return (
    <div style={containerStyle}>
      <div className="row justify-content-center ">
        <div className="col-lg-12">
          <div style={cardStyle} className="card">
            <div style={cardBodyStyle} className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h4 style={headerStyle} className="rep-name">
                  User Details List
                </h4>

                {/* Export Buttons */}
                <div>
                  <button
                    style={exportButtonStyle}
                    onClick={exportToCSV}
                    onMouseEnter={(e) => e.target.style.backgroundColor = "#e05a1f"}
                    onMouseLeave={(e) => e.target.style.backgroundColor = "#fc692a"}
                    className="me-2"
                  >
                    <i className="fas fa-file-csv me-2"></i>Export CSV
                  </button>
                  <button
                    style={exportButtonStyle}
                    onClick={exportToPDF}
                    onMouseEnter={(e) => e.target.style.backgroundColor = "#e05a1f"}
                    onMouseLeave={(e) => e.target.style.backgroundColor = "#fc692a"}
                  >
                    <i className="fas fa-file-pdf me-2"></i>Export PDF
                  </button>
                </div>
              </div>

              {loading ? (
                <div style={loadingStyle}>
                  <div className="spinner-border" style={{ color: "#fc692a" }} role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <p className="mt-3">Loading user details...</p>
                </div>
              ) : (
                <div style={tableContainerStyle} className="table-responsive">
                  <table style={tableStyle} className="table">
                    <thead style={tableHeaderStyle}>
                      <tr>
                        <th style={thStyle}>User ID</th>
                        <th style={thStyle}>Username</th>
                        <th style={thStyle}>Mobile</th>
                        <th style={thStyle}>First Name</th>
                        <th style={thStyle}>Last Name</th>
                        <th style={thStyle}>Designation</th>
                        <th style={thStyle}>Email</th>
                        <th style={thStyle}>Address</th>
                        <th style={thStyle}>Status</th>
                        <th style={thStyle}>Zone</th>
                        <th style={thStyle}>Circle</th>
                        <th style={thStyle}>SSA</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user, index) => (
                        <tr
                          key={user.userId}
                          style={{
                            backgroundColor: index % 2 === 0 ? '#ffffff' : '#f9f9f9',
                            transition: 'background-color 0.3s ease'
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#fff3e0'}
                          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = index % 2 === 0 ? '#ffffff' : '#f9f9f9'}
                        >
                          <td style={tdStyle}>{user.userId}</td>
                          <td style={tdStyle}>{user.username}</td>
                          <td style={tdStyle}>{user.mobileNumber}</td>
                          <td style={tdStyle}>{user.firstName}</td>
                          <td style={tdStyle}>{user.lastName}</td>
                          <td style={tdStyle}>{user.designation || "N/A"}</td>
                          <td style={tdStyle}>{user.email || "N/A"}</td>
                          <td style={tdStyle}>{user.address}</td>
                          <td style={tdStyle}>
                            <span style={user.status === 1 ? statusActiveStyle : statusInactiveStyle}>
                              {user.status === 1 ? "Active" : "Inactive"}
                            </span>
                          </td>
                          <td style={tdStyle}>{user.zone || "N/A"}</td>
                          <td style={tdStyle}>{user.circle || "N/A"}</td>
                          <td style={tdStyle}>{user.ssa || "N/A"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {users.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
                      No users found
                    </div>
                  )}
                </div>
              )}

              {/* Summary Section */}
              {!loading && users.length > 0 && (
                <div className="mt-4 text-muted" style={{ fontSize: '14px' }}>
                  <strong>Total Users:</strong> {users.length} |
                  <strong className="ms-3">Active:</strong> {users.filter(u => u.status === 1).length} |
                  <strong className="ms-3">Inactive:</strong> {users.filter(u => u.status !== 1).length}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserDetails;