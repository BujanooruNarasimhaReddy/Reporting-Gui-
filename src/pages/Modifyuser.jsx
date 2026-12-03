// import react, { useEffect, useState, submit } from "react";
// import '../App.css'
// import { useNavigate } from 'react-router-dom';
// import { getRouterUrl, getDburl } from '../components/configloader';

// const Modifyuser = () => {
//   let GuiUsername = localStorage.getItem('hrmsId');
//   // let GuiUsername = sessionStorage.getItem('hrmsId');
//   console.log(GuiUsername);
//   let history = useNavigate(); // Initialize useHistory hook
//   const [message, setmessage] = useState("");
//   const [showmessage, setShowmessage] = useState(false);
//   const [showPopup, setShowPopup] = useState(false);
//   const [formdata, setformData] = useState({
//     hrmsId: "",


//   });


//   // Define an async function within useEffect

//   const [routerUrl, setRouterUrl] = useState("");
//   const [dbUrl, setDbUrl] = useState("");


//   useEffect(() => {
//     const fetchRouterUrl = async () => {
//       try {
//         const url = await getRouterUrl();
//         const dbUrl = await getDburl();
//         setRouterUrl(url);
//         setDbUrl(dbUrl);
//       } catch (error) {
//         console.error("Error fetching base URL:", error);
//       }
//     };

//     fetchRouterUrl();
//   }, []);


//   const changeHandler = (e) => {
//     setformData({ ...formdata, [e.target.name]: e.target.value });
//     setShowmessage(false);
//   };

//   const submitHandler = async (e) => {
//     e.preventDefault();
//     const regbodydata = {
//       hrmsId: formdata.hrmsId,


//     };
//     console.log(regbodydata);
//     const senddatatoregapi = await fetch(
//       `${routerUrl}/ctopup-api-reports/fetchUserWithHrmsId?hrmsId=${formdata.hrmsId}&guiUsername=${GuiUsername}`,
//       {
//         method: "GET",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       }
//     );

//     const regresposne = await senddatatoregapi.json();
//     console.log(regresposne);
//     setmessage(regresposne.message);
//     if (regresposne.status == 200) {
//       history('/Modifyuseredit', { state: { apiData: regresposne } });

//       console.log(regresposne.data)
//     } else {
//       setShowPopup(true);

//     }
//   };


//   const handleOkPopup = () => {
//     window.location.reload("")
//   }
//   const handleClick = () => {
//     window.location.reload("")
//   }

//   return (
//     <>
//       <div className="container" style={{ marginTop: "100px", marginLeft: "110px" }}>
//         <div className="row justify-content-center">
//           <div className="col-lg-8">
//             <div className="card shadow border rounded">
//               <div className="card-body p-4">
//                 <h4 className="card-title text-center mb-4 rep-name">Reports for Modify User</h4>

//                 <form autoComplete="off" onSubmit={submitHandler}>

//                   <div className="row">
//                     <div className="col-sm-6">
//                       <div className="form-group">
//                         <label htmlFor="hrmsId">HRMS ID<span style={{ color: '#fc692a' }}>*</span></label>
//                         <input
//                           type="text"
//                           className="form-control"
//                           id="hrmsId"
//                           name="hrmsId"

//                           value={formdata.hrmsId}
//                           placeholder="Enter HRMS ID"
//                           maxLength={10}
//                           onChange={(e) => {
//                             // ✅ Allow only numbers
//                             const value = e.target.value.replace(/\D/g, "");
//                             changeHandler({ target: { name: e.target.name, value } });
//                           }}
//                           required
//                         />
//                       </div>
//                     </div>
//                   </div>


//                   <div className="d-flex justify-content-center mt-3" style={{ marginLeft: "-320px" }}>
//                     <button
//                       type="submit"
//                       className="px-3 py-1 text-white border-0 rounded me-3"
//                       style={{ backgroundColor: "#fc692a" }}
//                       disabled={showPopup}
//                     >
//                       Submit
//                     </button>

//                     <button
//                       type="button"
//                       className="px-3 py-1 text-white border-0 rounded"
//                       style={{ backgroundColor: "#fc692a" }}
//                       onClick={handleClick}
//                       disabled={showPopup}
//                     >
//                       Cancel
//                     </button>
//                   </div>
//                   {showPopup && (

//                     <div className="popup mt-5" style={{ width: '370px', marginLeft: '-90px' }}>
//                       <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 10px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
//                         <p>{message}</p>
//                         <button
//                           className='border-0 rounded text-white m-3 '
//                           onClick={handleOkPopup}>OK</button>
//                       </div>
//                     </div>
//                   )}
//                 </form>

//               </div>
//             </div>
//           </div>
//         </div>
//       </div>


//     </>
//   );
// }
// export default Modifyuser;




import React, { useEffect, useState } from "react";
import '../App.css'
import { useNavigate } from 'react-router-dom';
import { getRouterUrl, getDburl } from '../components/configloader';

const Modifyuser = () => {
  let GuiUsername = localStorage.getItem('hrmsId');
  // let GuiUsername = sessionStorage.getItem('hrmsId');
  console.log(GuiUsername);
  let history = useNavigate();
  const [message, setmessage] = useState("");
  const [showmessage, setShowmessage] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [formdata, setformData] = useState({
    hrmsId: "",
  });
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
  
  const changeHandler = (e) => {
    setformData({ ...formdata, [e.target.name]: e.target.value });
    setShowmessage(false);
  };
  
  const submitHandler = async (e) => {
    e.preventDefault();
    const regbodydata = {
      hrmsId: formdata.hrmsId,
    };
    console.log(regbodydata);
    const senddatatoregapi = await fetch(
      `${routerUrl}/ctopup-api-reports/fetchUserWithHrmsId?hrmsId=${formdata.hrmsId}&guiUsername=${GuiUsername}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    const regresposne = await senddatatoregapi.json();
    console.log(regresposne);
    setmessage(regresposne.message);
    if (regresposne.status == 200) {
      history('/Modifyuseredit', { state: { apiData: regresposne } });
      console.log(regresposne.data)
    } else {
      setShowPopup(true);
    }
  };

  const handleOkPopup = () => {
    setShowPopup(false);
    window.location.reload();
  }
  
  const handleClick = () => {
    window.location.reload("")
  }
  
  return (
    <>
      <div className="container" style={{ marginTop: "100px", marginLeft: "110px" }}>
        <div className="row justify-content-center">
          <div className="col-lg-9">
            <div className="card shadow border rounded">
              <div className="card-body p-4">
                <h4 className="card-title text-center mb-4 rep-name">Reports for Modify User</h4>
                <form autoComplete="off" onSubmit={submitHandler}>
                  <div className="row">
                    <div className="col-sm-4">
                      <div className="form-group">
                        <label htmlFor="hrmsId">HRMS ID<span style={{ color: '#fc692a' }}>*</span></label>
                        <input
                          type="text"
                          className="form-control"
                          id="hrmsId"
                          name="hrmsId"
                          value={formdata.hrmsId}
                          placeholder="Enter HRMS ID"
                          maxLength={10}
                          onChange={(e) => {
                            const value = e.target.value.replace(/\D/g, "");
                            changeHandler({ target: { name: e.target.name, value } });
                          }}
                          required
                        />
                      </div>
                    </div>
                  </div>
                  <div className="row mt-4">
                    <div className="col-12 d-flex gap-3">
                      <button
                        type="submit"
                        className="btn text-white"
                        style={{ backgroundColor: "#fc692a", padding: "8px 25px" }}
                        disabled={showPopup}
                      >
                        Submit
                      </button>
                      <button
                        type="button"
                        className="btn text-white"
                        style={{ backgroundColor: "#fc692a", padding: "8px 25px" }}
                        onClick={handleClick}
                        disabled={showPopup}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                  {showPopup && (
                    <div className="row mt-4 justify-content-center">
                      <div className="col-12 col-sm-10 col-md-8 col-lg-6 d-flex justify-content-center">
                        <div className="popup-content d-flex justify-content-between align-items-center p-3"
                          style={{
                            boxShadow: '10px 40px 10px rgba(0, 0, 0, 0.1)',
                            border: '1px solid #fc692a',
                            maxWidth: '370px',
                            width: '100%'
                          }}
                        >
                          <p className="mb-0 me-3">{message}</p>
                          <button
                            className="border-0 rounded text-white"
                            onClick={handleOkPopup}
                            style={{ backgroundColor: "#fc692a", padding: "5px 15px", marginLeft: '-8px' }}
                          >
                            OK
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Modifyuser;