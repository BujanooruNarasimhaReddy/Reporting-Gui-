// import { useEffect, useState } from "react";
// import "../App.css";

// import '../pages/Usercreation.css';
// import { getRouterUrl,getDburl } from '../components/configloader';

// const UserCreation = () => {
//   let roleid = localStorage.getItem('role_Id');
//   let uname = localStorage.getItem('hrmsId');
//   let username1 =  localStorage.getItem('username');
//   let zoneId = localStorage.getItem('zoneId');
//   let zoneName = localStorage.getItem('zoneName');
//   let circleId = localStorage.getItem('circleId');
//   let ssaName = localStorage.getItem('ssaName');
//    const [showPopup, setShowPopup] = useState(false);
//      const [message, setMessage] = useState(false);
//   let ssaId = localStorage.getItem('ssaId');
//   let circleName = localStorage.getItem('circleName');
//   const [show, setShow] = useState(true);
//   const [showCircle, setshowCircle] = useState(false);
//   const [showSsa, setshowSsa] = useState(false);
//   const [hrmsError, setHrmsError] = useState("");
  
//   const [showCircleName, setshowCircleName] = useState(false);
//   const [showzoneName, setshowzoneName] = useState(false);
//     const [showzone, setshowzone] = useState(false);


// const [checkboxValues, setCheckboxValues] = useState({
//   categoryWisePOS: false,
//   channelWiseReport: false,
//   dealerStatusReport: false,
//   dealerCreationReport: false,
//   epinReport: false,
//   frcStvChannelReport: false,
//   frcStvReport: false,
//   lowBalanceReport: false,
//   mnpCommissionReport: false,
//   mnpReport: false,
//   portalTransactionReport: false,
//   pvStvReport: false,
//   stockAllocationReport: false,
//   salesReport: false,
//   salesReconciliationReport: false,
//   selfCareAppReport: false,
//   topPerformerReport: false,
//   walletPassbookReport: false,
//   walletAdjustmentReport: false,
//   simInventoryReport:false,
//   simSwapReport:false,
//   fancySaleReport:false
// });




// const handleCheckboxChange = (name) => {
//   setCheckboxValues((prev) => ({
//     ...prev,
//     [name]: !prev[name],
//   }));
// };

//   const [selectedCircleName, setSelectedCircleName] = useState('');
//   const [selectedSsaName, setSelectedSsaName] = useState('');
//   const [zones, setzones] = useState([]);
//   const [region, setregion] = useState([]);
//   const [city, setcity] = useState([]);
//   const [formdata, setformData] = useState({
// username:"",
//     hrmsId:"",
//     mobileNumber:"",
//     firstName:"",
//   //  "contactNumber":"9390415354",
//   lastName:"",
//     status:"",// 1 - Active ,2- InActive ,3-Blocked , 4-Deleted
//     roleId:"",
//     createdBy:"",
//     dob:"",
//     address:"",
//     userIpAddress:"",
//    // "ipAdress":"172.22.9.36",
//     zoneId:"",
//     ssaId:"",
//     circleId:"",
//     designation:"",
//   email:"",



//   });
//   const [routerUrl, setRouterUrl] = useState("");
//     const [dbUrl, setDbUrl] = useState("");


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

//   useEffect(() => {
//     const delayDebounce = setTimeout(() => {
//       if (formdata.hrmsId) {
//         fetchHrmsData(formdata.hrmsId);
//       } else {
//         setHrmsError("");
//       }
//     }, 500);
//     return () => clearTimeout(delayDebounce);
//   }, [formdata.hrmsId]);

// const handlehrmsIdChange = (e) => {
//   const value = e.target.value.replace(/[^0-9]/g, "");
//   setformData((prev) => ({
//     ...prev,
//     hrmsId: value
//   }));
// };
// const HandleName1 = (e) => {
//   const value = e.target.value;

//   // ✅ Only allows letters, numbers, @, and _
//   const regex = /^[A-Za-z0-9@_]*$/;

//   if (regex.test(value)) {
//     setformData({ ...formdata, username: value });
//   }
// };

// const fetchHrmsData = async (hrmsId) => {
//   try {
//     const response = await fetch(`${routerUrl}/ctopup-api-reports/findGuiUser?hrmsId=${hrmsId}`);
//     const data = await response.json();
//     console.log(data);
//     if (data.status === 200) {
//       setHrmsError("HRMS ID Already Exist");
//       setHrmsValid(true);
//     } else {
//       setHrmsError("");
//       setHrmsValid(false);
//     }
//   } catch (error) {
//     console.error('Error during registration:', error);
//     setHrmsError("Error checking HrmsId");
//   }
// };
//   const { firstName, lastName, msisdn, role, citytype, hrmsId, password, email, gender, DOB, mobilenumber, ssaname, pincode, zonename, regionname, loginip } = formdata;
// // HRMS ID validation
// const [hrmsValid, setHrmsValid] = useState(false);
// const [hrmsNotValid, setHrmsNotValid] = useState(false);

// // Username validation

// const [usernameNotValid, setUsernameNotValid] = useState(false);
// ;
//   const [inputValue, setInputValue] = useState();


//   const changeHandler = e => {
//     const { name, value } = e.target;
//     if (e.target.value == '') {
//       setformData({ ...formdata, [name]: value });

//     }

//     else {

//      const zoneId = e.target.value;
// setformData({ ...formdata, [e.target.name]: e.target.value }); // Remove the array brackets
// console.log('Passing zoneId: ' + zoneId);

// fetch(`${dbUrl}/masterdata-db-api/zonebasedcircles?zoneId=${zoneId}`, {
//   method: 'GET',
//   headers: {
//     'Content-Type': 'application/json', // Corrected header value
//   },
// })
//   .then((response) => response.json())
//   .then((data) => {
//     console.log('Success:', data.data);
//     setregion(data.data);
//     console.log(region);
//   })
//   .catch((error) => {
//     console.error('Error:', error);
//   });


//     }
//   }

//   const setrole = async (e) => {
//     setformData({ ...formdata, [e.target.name]: e.target.value })
//     console.log(typeof(roleid));
//     console.log(typeof(e.target.value));


     
//       if(e.target.value  == "5"){
//       setshowzone(false);
//       setshowCircle(false);
//       setshowSsa(false);
//       }
//      else if (e.target.value  == "1"){
//         setshowSsa(true);
//         setshowzone(true);
//         setshowCircle(true);
   
    
//       }
 

  
//      else if(e.target.value  == "2"){
//         setshowSsa(false);
//       }
//       else if (e.target.value  == "3" || e.target.value  == "4"){
      
//         setshowSsa(true);
      
      

//     }
 
    
 

//   };
// const settextfield1 = (e) => {
//   const { name, value } = e.target;

//   // Allow only digits and dots, no spaces
//   let filteredValue = value.replace(/[^0-9.]/g, "");

//   // Allow multiple dots but prevent ".." sequences
//   filteredValue = filteredValue.replace(/\.{2,}/g, ".");

//   // Split into segments by dot
//   const segments = filteredValue.split(".");
//   const validSegments = segments.map((seg, index) => {
//     // Allow empty segment while typing (e.g. "117.23.")
//     if (seg === "") return "";

//     // If segment is numeric, clamp it to 255 (only when it's a full segment)
//     const num = parseInt(seg, 10);
//     if (!isNaN(num)) {
//       return num > 255 ? "255" : num.toString();
//     }

//     return "";
//   });

//   // Rejoin with dots (keeping trailing dot if user types it)
//   let finalValue = validSegments.join(".");
//   if (filteredValue.endsWith(".") && !finalValue.endsWith(".")) {
//     finalValue += ".";
//   }

//   setformData({
//     ...formdata,
//     [name]: finalValue,
//   });
// };


//   useEffect(() => {
  
//     if (roleid == "6" || roleid == "5" || roleid == "4" ) {
//       fetch(dbUrl + '/masterdata-db-api/zones')
//         .then((response) => response.json())
//         .then((data) => {
//           console.log('zones' + JSON.stringify(data.data));
//           setzones(data.data);
          
//         })
//         .catch((err) => {
//           console.log(err.message);
//         });
//     }
//     else if (roleid == "1") {

  
//       console.log('Passing zonename' + zonename)
//       fetch(`${dbUrl}/masterdata-db-api/zonebasedcircles?zoneId=${zoneId}`, {
//         method: 'GET', // or 'PUT'
//         headers: {
//           'Content-Type': 'applicazonestion/json',
//         },
//       })
//         .then((response) => response.json())
//         .then((data) => {
//           console.log('Success:', data);
//           setregion(data.data);

//         })
//         .catch((error) => {
//           console.error('Error:', error);
//         });

//     }
//     else if (roleid == "2") {

  
//       console.log('Passing zonename' + zonename)
     
//       fetch(dbUrl + `/masterdata-db-api/ssas?circleId=${circleId}`, {
//         method: 'GET', // or 'PUT'
//         headers: {
//           'Content-Type': 'application/json',
//         },
//       })
//         .then((response) => response.json())
//         .then((data) => {
//           console.log('Success:', data);
//           setcity(data.data);

//         })
//         .catch((error) => {
//           console.error('Error:', error);
//         });


  

//     }
//     else if (roleid == "3") {
//       fetch(dbUrl + '/getSSAAPI?zoneId=' + zonename + '' + '&circleID=' +  circleName + '')
//         .then((response) => response.json())
//         .then((data) => {
//           console.log('zones' + JSON.stringify(data.data));
//           setcity(data.data);
//         })
//         .catch((err) => {
//           console.log(err.message);
//         });
//     }

//     else {


//     }
//   }, [dbUrl]);


//   const changeCity = e => {
//     // Log the name and value
  
//     console.log("Name:", e.target.name, "Value:", e.target.value);

//     const selectedIndex = e.target.selectedIndex; // Get the index of the selected option
//     const selectedOption = e.target.options[selectedIndex]; // Get the selected option element
//     const circleName = selectedOption.textContent || selectedOption.innerText;
    
//     setSelectedCircleName(circleName); // Store the selected circle name
//     console.log('Selected Circle Name:', selectedOption.textContent || selectedOption.innerText);

//     if (e.target.value === '') {
//         setformData({ ...formdata, [e.target.name]: e.target.value });
//     } 

// else {
//       const circlename = e.target.value;
//       const zonename = formdata.salestype;
//       console.log('Passing city zonename' + circlename)

//       setformData({ ...formdata, [e.target.name]: e.target.value })
//       console.log('Passing zonename' + zonename)
    
//         fetch(dbUrl + `/masterdata-db-api/ssas?circleId=${circlename}`, {
//           method: 'GET', // or 'PUT'
//           headers: {
//             'Content-Type': 'application/json',
//           },
//         })
//           .then((response) => response.json())
//           .then((data) => {
//             console.log('Success:', data);
//             setcity(data.data);

//           })
//           .catch((error) => {
//             console.error('Error:', error);
//           });
  

//     }
//   }
//   const handleOkPopup = () => {
 
//     window.location.reload("");
   
//   }
//   const setCity = e => {
//     const city = e.target.value

//     setformData({ ...formdata, [e.target.name]: e.target.value })

//   }

  
// const settextfield = (e) => {
//   const { name, value } = e.target;

//   // ✅ Allow only alphabets and spaces
//   const allowedRegex = /^[A-Za-z\s]*$/;

//   if (allowedRegex.test(value)) {
//     setformData({
//       ...formdata,
//       [name]: value.trimStart(),
//     });
//   } else {
//     console.log("Numbers and special characters are not allowed");
//   }
// };

// const handleIpaddress = (e) => {
//   const { name, value } = e.target;

//   const allowedRegex = /^[0-9.]*$/;
//   const ipRegex = /^172\.22\.9\.(25[0-5]|2[0-4][0-9]|1?[0-9]{1,2})$/;

//   if (!allowedRegex.test(value)) return;

//   setformData({
//     ...formdata,
//     [name]: value,
//   });

//   if (value && !ipRegex.test(value)) {
//     console.log("Invalid IP range");
//   }
// };

//   const HandleDatechange = e => {


//     setformData({ 
//       ...formdata,
//        [e.target.name]:
//         e.target.value 
//       })
//       if(e.target.name="dob"){

//       };

//   }
  

// const HandleName = (e) => {
//   const { name, value } = e.target;

//   // ✅ Only alphabets and spaces allowed
//   const allowedRegex = /^[A-Za-z\s]*$/;

//   if (allowedRegex.test(value)) {
//     setformData({
//       ...formdata,
//       [name]: value.trimStart(),
//     });
//   } else {
//     console.log("Only alphabets are allowed in the first name");
//   }
// };



//   const handleMobile = (e) => {
//     const { name, value } = e.target;
  
//     // Regular expression to allow only numbers
//     const numberRegex = /^[0-9]*$/;
  
//     // Check if the value contains only numbers and has a length of up to 10 digits
//     if (numberRegex.test(value) && value.length <= 10) {
//       setformData({
//         ...formdata,
//         [name]: value
//       });
//     } else {
//       // Optional feedback for invalid input (e.g., alert or error message)
//       console.log("Only numbers are allowed and up to 10 digits");
//     }
//   };
// const handlePin = (e) => {
//   const { name, value } = e.target;

//   // ✅ Remove anything that's not a digit
//   const numericValue = value.replace(/\D/g, ""); 

//   setformData({
//     ...formdata,
//     [name]: numericValue
//   });
// };
// const settextfield2 = (e) => {
//   const { name, value } = e.target;

//   // ✅ Allow letters, numbers, spaces, '/', and '-'
//   const allowedRegex = /^[A-Za-z0-9\s/-]*$/;

//   if (allowedRegex.test(value)) {
//     setformData({
//       ...formdata,
//       [name]: value.trimStart(),
//     });
//   } else {
//     console.log("Only letters, numbers, spaces, '/', and '-' are allowed");
//   }
// };
// const settextgmail = (e) => {
//   const { name, value } = e.target;

//   // ✅ Allow only valid email characters
//   const allowedRegex = /^[A-Za-z0-9@._]*$/;

//   if (allowedRegex.test(value)) {
//     setformData({
//       ...formdata,
//       [name]: value.trimStart(),
//     });
//   } else {
//     console.log("Only letters, numbers, @, ., and _ are allowed");
//   }
// };

// const handlecancel = () => {
//      window.location.href = 'UserCreation';
// }
// useEffect(() => {
//   setformData((prevInput) => ({
//     ...prevInput,
//     permissions: {
//       categoryWiseActivePosStatus: checkboxValues.dealerPermissions ? 1 : 0,
//       channelWiseReport: checkboxValues.userPermissions ? 1 : 0,
//       dealerStatusReport: checkboxValues.walletPermissions ? 1 : 0,
//       dealerCreationReport: checkboxValues.commissionPermissions ? 1 : 0,
//       epinReport: checkboxValues.plansNumberpermissions ? 1 : 0,
//       frcStvChannelReport: checkboxValues.reportsPermissions ? 1 : 0,
//       frcStvReport: checkboxValues.stockCheck ? 1 : 0,
//       lowBalanceReport: checkboxValues.dealerMpinReset ? 1 : 0,
//       mnpCommissionReport: checkboxValues.franchiseAddBalance ? 1 : 0,
//       mnpReport: checkboxValues.bulkRecharge ? 1 : 0,
//       portalTransactionReport: checkboxValues.varepReports ? 1 : 0,
//       pvStvReport: checkboxValues.dealerStatus ? 1 : 0,
//       stockAllocationReport: checkboxValues.userActivityReports ? 1 : 0,
//       salesReport: checkboxValues.reportsPermissions ? 1 : 0,
//       salesReconciliationReport: checkboxValues.stockCheck ? 1 : 0,
//       selfcareAppReport: checkboxValues.dealerMpinReset ? 1 : 0,
//       topPerformerReport: checkboxValues.franchiseAddBalance ? 1 : 0,
//       walletPassbookReport: checkboxValues.bulkRecharge ? 1 : 0,
//       walletAdjustmentReport: checkboxValues.varepReports ? 1 : 0,
//       thirteenDigitM2mReport: checkboxValues.dealerStatus ? 1 : 0,
//           simInventoryReport: checkboxValues.simInventoryReport ? 1 : 0,
//                     simSwapReport: checkboxValues.simSwapReport ? 1 : 0,
//                        fancySaleReport: checkboxValues.fancySaleReport ? 1 : 0,
          
//     },
//   }));
// }, [checkboxValues]);


//   const handleSubmitt = async (e) => {
//     e.preventDefault();
//     const registerUrl = routerUrl + "/ctopup-api-reports/usercreation";
//     let regbodydata = {};  // Declare regbodydata as an empty object outside the conditionals
  
//     // Prepare request body based on roleid
//     if (roleid == '6') {
//       regbodydata = {
//         dob: formdata.dob,
//         username:formdata.username,
//         hrmsId: formdata.hrmsId,
//         address: formdata.address,
//         password: formdata.password,
//         firstName: formdata.firstName,
//         lastName: formdata.lastName,
//         roleId: formdata.roleId,
//         createdBy: username1,
//         mobileNumber: formdata.mobileNumber,
//         ssaId: formdata.ssaId,
//         pincode: formdata.pincode,
//         userIpAddress: formdata.userIpAddress,
//         zoneId: formdata.zone_id,
//         circleId: formdata.circleId,
//         designation:formdata.designation,
//         email:formdata.email,
//          reportsPermission: {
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
//       thirteenDigitM2MReport: checkboxValues.thirteenDigitM2MReport ? 1 : 0,
//             simInventoryReport: checkboxValues.simInventoryReport ? 1 : 0,
//                       simSwapReport: checkboxValues.simSwapReport ? 1 : 0,
//                        fancySaleReport: checkboxValues.fancySaleReport ? 1 : 0,

//     },
//       };
//     } 
//     else if (roleid == '1') {
//       regbodydata = {
//         dob: formdata.dob,
//           username:formdata.username,
//         hrmsId: formdata.hrmsId,
//         address: formdata.address,
//         password: formdata.password,
//         firstName: formdata.firstName,
//         lastName: formdata.lastName,
//         roleId: formdata.roleId,
//         createdBy: username1,
//         mobileNumber: formdata.mobileNumber,
//         ssaId: formdata.ssaId,
//         pincode: formdata.pincode,
//         userIpAddress: formdata.userIpAddress,
//         zoneId: zoneId,  // Assuming zoneId is defined somewhere in your code
//         circleId: formdata.circleId,
//              designation:formdata.designation,
//         email:formdata.email,
//          reportsPermission: {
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
//       thirteenDigitM2MReport: checkboxValues.thirteenDigitM2MReport ? 1 : 0,
//                simInventoryReport: checkboxValues.simInventoryReport ? 1 : 0,
//                          simSwapReport: checkboxValues.simSwapReport ? 1 : 0,
//                        fancySaleReport: checkboxValues.fancySaleReport ? 1 : 0,
//     },
//       };
//     }
//     else if (roleid == '2') {
//       regbodydata = {
//         dob: formdata.dob,
//           username:formdata.username,
//         hrmsId: formdata.hrmsId,
//         address: formdata.address,
//         password: formdata.password,
//         firstName: formdata.firstName,
//         lastName: formdata.lastName,
//         roleId: formdata.roleId,
//         createdBy: username1,
//         mobileNumber: formdata.mobileNumber,
//         ssaId: formdata.ssaId,
//         pincode: formdata.pincode,
//         userIpAddress: formdata.userIpAddress,
//         zoneId: zoneId,  // Assuming zoneId is defined somewhere in your code
//         circleId: circleId,
//              designation:formdata.designation,
//         email:formdata.email,
//          reportsPermission: {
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
//       thirteenDigitM2MReport: checkboxValues.thirteenDigitM2MReport ? 1 : 0,
//                simInventoryReport: checkboxValues.simInventoryReport ? 1 : 0,
//                          simSwapReport: checkboxValues.simSwapReport ? 1 : 0,
//                        fancySaleReport: checkboxValues.fancySaleReport ? 1 : 0,
//     },
//       };
//     }
//         else if (roleid == '3') {
//            regbodydata = {
//         dob: formdata.dob,
//           username:formdata.username,
//         hrmsId: formdata.hrmsId,
//         address: formdata.address,
//         password: formdata.password,
//         firstName: formdata.firstName,
//         lastName: formdata.lastName,
//         roleId: formdata.roleId,
//         createdBy:username1,
//         mobileNumber: formdata.mobileNumber,
//         ssaId: formdata.ssaId,
//         pincode: formdata.pincode,
//         userIpAddress: formdata.userIpAddress,
//         zoneId: formdata.zoneId,  // Assuming zoneId is defined somewhere in your code
//         circleId: formdata.circleId,
//              designation:formdata.designation,
//         email:formdata.email,
//          reportsPermission: {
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
  
//       pvStvReport: checkboxValues.pvStvReport ? 1 : 0,

//       salesReport: checkboxValues.salesReport ? 1 : 0,
//       salesReconciliationReport: checkboxValues.salesReconciliationReport ? 1 : 0,
//       topPerformerReport: checkboxValues.topPerformerReport ? 1 : 0,
//       walletPassbookReport: checkboxValues.walletPassbookReport ? 1 : 0,
//       walletAdjustmentReport: checkboxValues.walletAdjustmentReport ? 1 : 0,
//       thirteenDigitM2MReport: checkboxValues.thirteenDigitM2MReport ? 1 : 0,
//                 simSwapReport: checkboxValues.simSwapReport ? 1 : 0,
//                        fancySaleReport: checkboxValues.fancySaleReport ? 1 : 0,
           
//     },
//       };
//     }
//      else if (roleid == '4') {
//            regbodydata = {
//         dob: formdata.dob,
//           username:formdata.username,
//         hrmsId: formdata.hrmsId,
//         address: formdata.address,
//         password: formdata.password,
//         firstName: formdata.firstName,
//         lastName: formdata.lastName,
//         roleId: formdata.roleId,
//         createdBy:username1,
//         mobileNumber: formdata.mobileNumber,
//         ssaId: formdata.ssaId,
//         pincode: formdata.pincode,
//         userIpAddress: formdata.userIpAddress,
//         zoneId: formdata.zoneId,  // Assuming zoneId is defined somewhere in your code
//         circleId: formdata.circleId,
//              designation:formdata.designation,
//         email:formdata.email,
//          reportsPermission: {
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
//       thirteenDigitM2MReport: checkboxValues.thirteenDigitM2MReport ? 1 : 0,
//                simInventoryReport: checkboxValues.simInventoryReport ? 1 : 0,
//                          simSwapReport: checkboxValues.simSwapReport ? 1 : 0,
//                        fancySaleReport: checkboxValues.fancySaleReport ? 1 : 0,
//     },
//       };
//     }
//     // Send the data to the registration API
//  try {
//   const senddatatoregapi = await fetch(registerUrl, {
//     method: "POST",
//     body: JSON.stringify(regbodydata),
//     headers: {
//       "Content-Type": "application/json",
//     },
//   });

//   const regresposne = await senddatatoregapi.json();
//   console.log('Final response:', JSON.stringify(regresposne));

//   setMessage(regresposne.message);
// if (regresposne.status === 201) {
     
//       setShowPopup(true);
//       // Optional redirect after delay
//       // setTimeout(() => window.location.href = 'UserCreation', 2000);
//     } else if (regresposne.status === 500) {
   
//       setShowPopup(true);
//       setTimeout(() => {
//         window.location.href = 'Pagenotfound';
//       }, 2000);
//     } else if (
//       regresposne.status === 404 ||
//       regresposne.status === 400 ||
//       regresposne.status === 409
//     ) {
     
//       setShowPopup(true);
//     } else {
      
//       setShowPopup(true);
//     }

// } catch (error) {
//   console.error('Error during registration:', error);
//     setShowPopup(true);
// }


//   };
//   if  ( roleid == "1"){
//   return (
//     <>

 

// <div className={`container  ${show ? '' : ''}`}  style={{marginLeft:"125px",marginTop:"75px",marginLeft:"20px"}}>

//   <div className="row card shadow border-rounded justify-content-center">
//     <div className="col-lg-10">

//  <h3 className="text-center rep-name mb-2 mt-3">Reports User Creation Form</h3>

           

//             <form onSubmit={handleSubmitt} autoComplete="off" className="row">
//               {/* Left Column */}
//               <div className="col-md-6 p-4">
//                 <div className="row mb-3">
//                   <label htmlFor="hrmsId" className="col-sm-4 col-form-label">HRMS ID <span style={{ color: '#fc692a' }}> *</span></label>
//                   <div className="col-sm-8">
                   
//                     <input
//                       type="text"
//                       className="form-control"
//                       placeholder="HRMS ID"
//                       name="hrmsId"
//                       maxLength={10}
                    
//                       value={formdata.hrmsId}
//                       onChange={handlehrmsIdChange}
//                       required
//                     />
//                          {hrmsValid && <span style={{color:'#fc692a'}}>{hrmsError}</span>}
//     {hrmsNotValid && <span style={{color:'#fc692a'}}>Valid HrmsId</span>}
//                   </div>
//                 </div>
//   <div className="row mb-3">
//                   <label htmlFor="firstName" className="col-sm-4 col-form-label">User Name<span style={{ color: '#fc692a' }}>*</span></label>
//                   <div className="col-sm-8">
//                    <input
//   type="text"
//   className="form-control"
//   name="username"
//   value={formdata.username}
//   onChange={HandleName1}
//   placeholder="User Name"
//   required
// />


//                   </div>
//                 </div>
//                 <div className="row mb-3">
//                   <label htmlFor="firstName" className="col-sm-4 col-form-label">First Name<span style={{ color: '#fc692a' }}>*</span></label>
//                   <div className="col-sm-8">
//                     <input
//                       type="text"
//                       className="form-control"
//                       name="firstName"
//                          disabled={showPopup}
//                       value={formdata.firstName}
//                       onChange={HandleName}
//                       placeholder="First Name"
//                       required
//                     />
//                   </div>
//                 </div>

//                 <div className="row mb-3">
//                   <label htmlFor="lastName" className="col-sm-4 col-form-label">Last Name<span style={{ color: '#fc692a' }}>*</span></label>
//                   <div className="col-sm-8">
//                     <input
//                       type="text"
//                       className="form-control"
//                       name="lastName"
//                          disabled={showPopup}
//                       value={formdata.lastName}
//                       onChange={HandleName}
//                       placeholder="Last Name"
//                       required
//                     />
//                   </div>
//                 </div>

//                 <div className="row mb-3">
//             <label className="col-sm-4 col-form-label">Designation<span style={{ color: '#fc692a' }}>*</span></label>
//             <div className="col-sm-8">
//               <input
//                 type="text"
//                   disabled={showPopup}
//                 className="form-control"
//                 name="designation"
//                 value={formdata.designation}
//                 onChange={settextfield}
//                 placeholder="Designation"
//                 required
//               />
//             </div>
//           </div>



//                 <div className="row mb-3">
//             <label className="col-sm-4 col-form-label">Email Id<span style={{ color: '#fc692a' }}>*</span></label>
//             <div className="col-sm-8">
//               <input
//                 type="text"
//                   disabled={showPopup}
//                 className="form-control"
//                 name="email"
//                 value={formdata.email}
//                onChange={settextgmail}
//                 placeholder="Email Id"
//                 required
//               />
//             </div>
//           </div>

//                 <div className="row mb-3">
//                   <label htmlFor="address" className="col-sm-4 col-form-label">Address<span style={{ color: '#fc692a' }}>*</span></label>
//                   <div className="col-sm-8">
//                     <input
//                       type="text"
//                       className="form-control"
//                       name="address"
//                          disabled={showPopup}
//                       value={formdata.address}
//                       onChange={settextfield2}
//                       placeholder="Address"
//                       required
//                     />
//                   </div>
//                 </div>

//                 <div className="row mb-3">
//                   <label htmlFor="dob" className="col-sm-4 col-form-label">Date of Birth<span style={{ color: '#fc692a' }}>*</span></label>
//                   <div className="col-sm-8">
//                     <input
//                       type="date"
//                       className="form-control"
//                       name="dob"
//                          disabled={showPopup}
//                       value={formdata.dob}
//                       onChange={HandleDatechange}
//                       max={new Date(new Date().setFullYear(new Date().getFullYear() - 18)).toISOString().split("T")[0]}
//                       required
//                     />
//                   </div>
//                 </div>

//                 <div className="row mb-3">
//                   <label htmlFor="userIpAddress" className="col-sm-4 col-form-label">Login IP<span style={{ color: '#fc692a' }}>*</span></label>
//                   <div className="col-sm-8">
//                   <input
//   type="text"
//   disabled={showPopup}
//   className="form-control"
//   name="userIpAddress"
//   value={formdata.userIpAddress}
//   onChange={handleIpaddress}
//   placeholder="IP Address"
//   required
//   inputMode="numeric"
//   maxLength={15}
//   pattern="^172\.22\.9\.(25[0-5]|2[0-4][0-9]|1?[0-9]{1,2})$"
//   title="Only IPs in the 172.22.9.x range are allowed"
// />
//                   </div>
//                 </div>
//               </div>

//               {/* Right Column */}
//               <div className="col-md-6 p-4">
//                 <div className="row mb-3">
//                   <label htmlFor="mobileNumber" className="col-sm-4 col-form-label">Mobile Number<span style={{ color: '#fc692a' }}>*</span></label>
//                   <div className="col-sm-8">
//                     <input
//                       type="text"
//                       className="form-control"
//                       name="mobileNumber"
//                          disabled={showPopup}
//                       value={formdata.mobileNumber}
//                       onChange={handleMobile}
//                       placeholder="Mobile Number"
//                       maxLength={10}
//                       required
//                     />
//                   </div>
//                 </div>

//                 <div className="row mb-3">
//                   <label htmlFor="pincode" className="col-sm-4 col-form-label">Pincode<span style={{ color: '#fc692a' }}>*</span></label>
//                   <div className="col-sm-8">
//                     <input
//                       type="tel"
//                       className="form-control"
//                       name="pincode"
//                       value={pincode}
//                          disabled={showPopup}
//                       onChange={handlePin}
//                       placeholder="Pincode"
//                       minLength={6}
//                       maxLength={6}
//                       required
//                     />
//                   </div>
//                 </div>

//                 <div className="row mb-3">
//                   <label htmlFor="roleId" className="col-sm-4 col-form-label">User Level<span style={{ color: '#fc692a' }}>*</span></label>
//                   <div className="col-sm-8">
//                     <select
//                       className="form-select"
//                       name="roleId"
//                          disabled={showPopup}
//                       value={formdata.roleId}
//                       onChange={setrole}
//                       required
//                     >
//                       <option>Select User Level</option>
//                       <option value="2">Circle Level</option>
//                       <option value="3">SSA Level</option>
//                       <option value="4">Customer Care</option>
//                     </select>
//                   </div>
//                 </div>

//                 <div className="row mb-3">
//                   <label htmlFor="Zone_Name" className="col-sm-4 col-form-label">Select Zone<span style={{ color: '#fc692a' }}>*</span></label>
//                   <div className="col-sm-8">
//                     <input
//                       type="text"
//                       className="form-control"
//                       name="Zone_Name"
//                          disabled={showPopup}
//                       value={zoneName}
//                       onChange={settextfield}
//                       placeholder="Zone"
//                       required
//                     />
//                   </div>
//                 </div>

//                 <div className="row mb-3">
//                   <label htmlFor="circleId" className="col-sm-4 col-form-label">Select Circle<span style={{ color: '#fc692a' }}>*</span></label>
//                   <div className="col-sm-8">
//                     <select
//                       className="form-select"
//                       name="circleId"
//                          disabled={showPopup}
//                       value={formdata.circleId}
//                       onChange={changeCity}
//                       required
//                     >
//                       <option value="">-- Select --</option>
//                       {region.map((r) => (
//                         <option key={r.id} value={r.circleId}>
//                           {r.circleName}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                 </div>

//                 {showSsa && (
//                   <div className="row mb-3">
//                     <label htmlFor="ssaId" className="col-sm-4 col-form-label">Select SSA<span style={{ color: '#fc692a' }}>*</span></label>
//                     <div className="col-sm-8">
//                       <select
//                         className="form-select"
//                         name="ssaId"
//                            disabled={showPopup}
//                         value={formdata.ssaId}
//                         onChange={setCity}
//                         required
//                       >
//                         <option value="">-- Select --</option>
//                         {city.map((c) => (
//                           <option key={c.id} value={c.ssaId}>
//                             {c.ssaName}
//                           </option>
//                         ))}
//                       </select>
//                     </div>
//                   </div>
//                 )}
//    </div>
// {checkboxValues && (
//   <>
//     {/* 1️⃣ Card - Category Wise Active POS */}
//     <div className="card mt-2 ms-5" style={{ background: "#f2f2f2" }}>
//       <div className="row m-2">
//         <input
//           className="form-check-input"
//           type="checkbox"
//           id="categoryWiseActivePosStatus"
//           name="categoryWiseActivePosStatus"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.categoryWiseActivePosStatus}
//           onChange={() => handleCheckboxChange("categoryWiseActivePosStatus")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox1">
//           Category Wise Active POS
//         </label>

//         <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="channelWiseReport"
//           name="channelWiseReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.channelWiseReport}
//           onChange={() => handleCheckboxChange("channelWiseReport")}
//         />
//         <label className="col-3 form-label" htmlFor="userManagementCheckbox1">
//           Channel Wise Report
//         </label>

//         <input
//           className="form-check-input"
//           type="checkbox"
//           id="dealerStatusReport"
//           name="dealerStatusReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.dealerStatusReport}
//           onChange={() => handleCheckboxChange("dealerStatusReport")}
//         />
//         <label className="col-3 form-label" htmlFor="reportsCheckbox1">
//           Dealer Status Report
//         </label>
//       </div>
 

//     {/* 2️⃣ Card - Dealer Creation Report */}

//       <div className="row m-2">
//         <input
//           className="form-check-input"
//           type="checkbox"
//           id="dealerCreationReport"
//           name="dealerCreationReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.dealerCreationReport}
//           onChange={() => handleCheckboxChange("dealerCreationReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox2">
//           Dealer Creation Report
//         </label>

//         <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="epinReport"
//           name="epinReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.epinReport}
//           onChange={() => handleCheckboxChange("epinReport")}
//         />
//         <label className="col-3 form-label" htmlFor="userManagementCheckbox2">
//           Epin Report
//         </label>

//         <input
//           className="form-check-input ms-0"
//           type="checkbox"
//           id="frcStvChannelReport"
//           name="frcStvChannelReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.frcStvChannelReport}
//           onChange={() => handleCheckboxChange("frcStvChannelReport")}
//         />
//         <label className="col-3 form-label" htmlFor="reportsCheckbox2">
//           FRC/STV Channel Report
//         </label>
//       </div>
 

//     {/* 3️⃣ Card - FRC/STV Report */}
 
//       <div className="row m-2">
//         <input
//           className="form-check-input "
//           type="checkbox"
//           id="frcStvReport"
//           name="frcStvReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.frcStvReport}
//           onChange={() => handleCheckboxChange("frcStvReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox3">
//           FRC/STV Report
//         </label>

//         <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="lowBalanceReport"
//           name="lowBalanceReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.lowBalanceReport}
//           onChange={() => handleCheckboxChange("lowBalanceReport")}
//         />
//         <label className="col-3 form-label" htmlFor="userManagementCheckbox3">
//           Low Balance Report
//         </label>

//         <input
//           className="form-check-input ms-0"
//           type="checkbox"
//           id="mnpCommissionReport"
//           name="mnpCommissionReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.mnpCommissionReport}
//           onChange={() => handleCheckboxChange("mnpCommissionReport")}
//         />
//         <label className="col-3 form-label" htmlFor="reportsCheckbox3">
//           MNP Commission Report
//         </label>
//       </div>


//     {/* 4️⃣ Card - MNP Report */}

//       <div className="row m-2">
//         <input
//           className="form-check-input "
//           type="checkbox"
//           id="mnpReport"
//           name="mnpReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.mnpReport}
//           onChange={() => handleCheckboxChange("mnpReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox4">
//           MNP Report
//         </label>

//         <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="portalTransactionReport"
//           name="portalTransactionReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.portalTransactionReport}
//           onChange={() => handleCheckboxChange("portalTransactionReport")}
//         />
//         <label className="col-3 form-label" htmlFor="userManagementCheckbox4">
//           Portal Transaction Report
//         </label>

//         <input
//           className="form-check-input ms-0"
//           type="checkbox"
//           id="pvStvReport"
//           name="pvStvReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.pvStvReport}
//           onChange={() => handleCheckboxChange("pvStvReport")}
//         />
//         <label className="col-3 form-label" htmlFor="reportsCheckbox4">
//           PV/STV Report
//         </label>
//       </div>


//     {/* 5️⃣ Card - Stock Allocation Report */}
 
//       <div className="row m-2">
//         <input
//           className="form-check-input "
//           type="checkbox"
//           id="stockAllocationReport"
//           name="stockAllocationReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.stockAllocationReport}
//           onChange={() => handleCheckboxChange("stockAllocationReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox5">
//           Stock Allocation Report
//         </label>

//         <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="salesReport"
//           name="salesReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.salesReport}
//           onChange={() => handleCheckboxChange("salesReport")}
//         />
//         <label className="col-3 form-label" htmlFor="userManagementCheckbox5">
//           Sales Report
//         </label>

//         <input
//           className="form-check-input ms-0"
//           type="checkbox"
//           id="salesReconciliationReport"
//           name="salesReconciliationReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.salesReconciliationReport}
//           onChange={() => handleCheckboxChange("salesReconciliationReport")}
//         />
//         <label className="col-3 form-label" htmlFor="reportsCheckbox5">
//           Sales Reconciliation Report
//         </label>
//       </div>


//     {/* 6️⃣ Card - SelfCare App Report */}

//       <div className="row m-2">
//         <input
//           className="form-check-input "
//           type="checkbox"
//           id="selfcareAppReport"
//           name="selfcareAppReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.selfcareAppReport}
//           onChange={() => handleCheckboxChange("selfcareAppReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox6">
//           SelfCare App Report
//         </label>

//         <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="topPerformerReport"
//           name="topPerformerReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.topPerformerReport}
//           onChange={() => handleCheckboxChange("topPerformerReport")}
//         />
//         <label className="col-3 form-label" htmlFor="userManagementCheckbox6">
//           Top Performer Report
//         </label>

//         <input
//           className="form-check-input ms-0"
//           type="checkbox"
//           id="walletPassbookReport"
//           name="walletPassbookReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.walletPassbookReport}
//           onChange={() => handleCheckboxChange("walletPassbookReport")}
//         />
//         <label className="col-3 form-label" htmlFor="reportsCheckbox6">
//           Wallet Passbook Report
//         </label>
//       </div>
   



//       <div className="row m-2">
//         <input
//           className="form-check-input "
//           type="checkbox"
//           id="walletAdjustmentReport"
//           name="walletAdjustmentReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.walletAdjustmentReport}
//           onChange={() => handleCheckboxChange("walletAdjustmentReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox7">
//           Wallet Adjustment Report
//         </label>

//          <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="thirteenDigitM2mReport"
//           name="thirteenDigitM2mReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.thirteenDigitM2mReport}
//           onChange={() => handleCheckboxChange("thirteenDigitM2mReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox7">
//        13Digitm2mreport
//         </label>
//             <input
//           className="form-check-input "
//           type="checkbox"
//           id="simInventoryReport"
//           name="simInventoryReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.simInventoryReport}
//           onChange={() => handleCheckboxChange("simInventoryReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox7">
//        Sim Inventory Report
//         </label>
//       </div>


//  <div className="row m-2">
//         <input
//           className="form-check-input "
//           type="checkbox"
//           id="simSwapReport"
//           name="simSwapReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.simSwapReport}
//           onChange={() => handleCheckboxChange("simSwapReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox7">
//          Sim Swap Report
//         </label>

//          <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="fancySaleReport"
//           name="fancySaleReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.fancySaleReport}
//           onChange={() => handleCheckboxChange("fancySaleReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox7">
//     Fancy Sales Report
//         </label>
      
//       </div>

     
//     </div>
//   </>
// )}
      
//               <div className="col-8  text-center mt-1 ">
// <button 
//   disabled={hrmsValid || showPopup} 
//   type="submit"  
//   className="px-3 py-1 text-white border-0 rounded" 
//   style={{ backgroundColor: "#fc692a" }}
// >
//   Register
// </button>
//     <button 
//  disabled={showPopup}
//    type="button" 
//   className="px-3 ms-3  py-1 text-white border-0 rounded" 
//   style={{ backgroundColor: "#fc692a" }}
// >
//   Cancel
// </button>

//               </div>
//             </form>
//           </div>
//             {showPopup && (
//               <div className="popup mt-5" style={{width: '350px', marginLeft: '-150px', }}>
//                       <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 10px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
//                         <p>{message}</p>
//                         <button
//                           className='border-0 rounded text-white m-3 '
//                           onClick={handleOkPopup}>OK</button>
//                       </div>
//                     </div>
//           )}
//         </div>
//       </div>
//     </>
//   );
// }
// if  ( roleid == "2"){
//   return (
//     <>

// <div className={`container  ${show ? '' : ''}`}  style={{marginLeft:"125px",marginTop:"75px"}}>

//   <div className="row card shadow border-rounded justify-content-center">
//     <div className="col-lg-10">

//  <h3 className="text-center rep-name mb-2 mt-3">Reports User Creation Form</h3>


//       <form onSubmit={handleSubmitt} autoComplete="off" className="row">

//         {/* LEFT COLUMN */}
//         <div className="col-md-6 px-4">
//           {/* hrmsId */}
//           <div className="row mb-3">
//             <label className="col-sm-4 col-form-label">HRMS ID<span style={{ color: '#fc692a' }}>*</span></label>
//             <div className="col-sm-8">
//              <input
//       type="text"
//       className="form-control"
//       placeholder="HRMS ID"
//       name="hrmsId"
//         maxLength={10}
//               onChange={handlehrmsIdChange}       
//       value={formdata.hrmsId}
//       // onChange={(e) => {
//       //   const value = e.target.value.replace(/[^0-9]/g, "");
//       //   settextfield({ target: { name: "hrmsId", value } });
//       // }}
//       required
//     />
//         {hrmsValid && <span style={{color:'#fc692a'}}>{hrmsError}</span>}
//     {hrmsNotValid && <span style={{color:'#fc692a'}}>Valid HrmsId</span>}
//             </div>
//           </div>
// <div className="row mb-3">
//                   <label htmlFor="firstName" className="col-sm-4 col-form-label">User Name<span style={{ color: '#fc692a' }}>*</span></label>
//                   <div className="col-sm-8">
//                   <input
//   type="text"
//   className="form-control"
//   name="username"
//   value={formdata.username}
//   onChange={HandleName1}
//   placeholder="User Name"
//   required
// />


//                   </div>
//                 </div>
//           {/* First Name */}
//           <div className="row mb-3">
//             <label className="col-sm-4 col-form-label">First Name<span style={{ color: '#fc692a' }}>*</span></label>
//             <div className="col-sm-8">
//               <input
//                 type="text"
//                    disabled={showPopup}
//                 className="form-control"
//                 name="firstName"
//                 value={formdata.firstName}
//                 onChange={HandleName}
//                 placeholder="First Name"
//                 required
//               />
//             </div>
//           </div>

//           {/* Last Name */}
//           <div className="row mb-3">
//             <label className="col-sm-4 col-form-label">Last Name<span style={{ color: '#fc692a' }}>*</span></label>
//             <div className="col-sm-8">
//               <input
//                 type="text"
//                    disabled={showPopup}
//                 className="form-control"
//                 name="lastName"
//                 value={formdata.lastName}
//                 onChange={HandleName}
//                 placeholder="Last Name"
//                 required
//               />
//             </div>
//           </div>

//                 <div className="row mb-3">
//             <label className="col-sm-4 col-form-label">Designation<span style={{ color: '#fc692a' }}>*</span></label>
//             <div className="col-sm-8">
//               <input
//                 type="text"
//                   disabled={showPopup}
//                 className="form-control"
//                 name="designation"
//                 value={formdata.designation}
//                 onChange={settextfield}
//                 placeholder="Designation"
//                 required
//               />
//             </div>
            
//           </div>



//            <div className="row mb-3">
//   <label className="col-sm-4 col-form-label">
//     Email Id<span style={{ color: '#fc692a' }}>*</span>
//   </label>
//   <div className="col-sm-8">
//     <input
//       type="email"
//       disabled={showPopup}
//       className="form-control"
//       name="email"
//       value={formdata.email}
//     onChange={settextgmail}
//       placeholder="Enter Email Id"
//       required
//       pattern="[a-zA-Z0-9._%+-]+@gmail\.com"
//       title="Email must be a valid Gmail address (e.g., example@gmail.com)"
//     />
//   </div>
// </div>
//           {/* Address */}
//           <div className="row mb-3">
//             <label className="col-sm-4 col-form-label">Address<span style={{ color: '#fc692a' }}>*</span></label>
//             <div className="col-sm-8">
//               <input
//                 type="text"
//                   disabled={showPopup}
//                 className="form-control"
//                 name="address"
//                 value={formdata.address}
//                  onChange={settextfield2}
//                 placeholder="Address"
//                 required
//               />
//             </div>
//           </div>




//           {/* Date of Birth */}
//           <div className="row mb-3">
//             <label className="col-sm-4 col-form-label">Date of Birth<span style={{ color: '#fc692a' }}>*</span></label>
//             <div className="col-sm-8">
//               <input
//                 type="date"
//                   disabled={showPopup}
//                 className="form-control"
//                 name="dob"
//                 value={formdata.dob}
//                 onChange={HandleDatechange}
//                 required
//                 max={new Date(new Date().setFullYear(new Date().getFullYear() - 18))
//                   .toISOString()
//                   .split("T")[0]}
//               />
//             </div>
//           </div>

//           {/* Login IP */}
//           <div className="row mb-3">
//             <label className="col-sm-4 col-form-label">Login IP<span style={{ color: '#fc692a' }}>*</span></label>
//             <div className="col-sm-8">
// <input
//   type="text"
//   disabled={showPopup}
//   className="form-control"
//   name="userIpAddress"
//   value={formdata.userIpAddress}
//   onChange={handleIpaddress}
//   placeholder="IP Address"
//   required
//   inputMode="numeric"
//   maxLength={15}
//   pattern="^172\.22\.9\.(25[0-5]|2[0-4][0-9]|1?[0-9]{1,2})$"
//   title="Only IPs in the 172.22.9.x range are allowed"
// />


//             </div>
//           </div>
//         </div>

//         {/* RIGHT COLUMN */}
//         <div className="col-md-6 px-4">
//           {/* Mobile Number */}
//           <div className="row mb-3">
//             <label className="col-sm-4 col-form-label">Mobile Number<span style={{ color: '#fc692a' }}>*</span></label>
//             <div className="col-sm-8">
//               <input
//                 type="text"
//                   disabled={showPopup}
//                 className="form-control"
//                 name="mobileNumber"
//                 value={formdata.mobileNumber}
//                 onChange={handleMobile}
//                 maxLength={10}
//                 placeholder="Mobile Number"
//                 required
//               />
//             </div>
//           </div>

//           {/* Pincode */}
//           <div className="row mb-3">
//             <label className="col-sm-4 col-form-label">Pincode<span style={{ color: '#fc692a' }}>*</span></label>
//             <div className="col-sm-8">
//               <input
//                 type="text"
//                   disabled={showPopup}
//                 className="form-control"
//                 name="pincode"
//                 value={pincode}
//                 onChange={handlePin}
//                 minLength={6}
//                 maxLength={6}
//                 placeholder="Pincode"
//                 required
//               />
//             </div>
//           </div>

//           {/* Role */}
//           <div className="row mb-3">
//             <label className="col-sm-4 col-form-label">User Level<span style={{ color: '#fc692a' }}>*</span></label>
//             <div className="col-sm-8">
//               <select
//                 className="form-control"
//                 name="roleId"
//                   disabled={showPopup}
//                 value={formdata.roleId}
//                 onChange={setrole}
//                 required
//               >
//                 <option>Select Level</option>
//                 <option value="3">Ssa Level</option>
//               </select>
//             </div>
//           </div>

//           {/* Zone */}
//           <div className="row mb-3">
//             <label className="col-sm-4 col-form-label">Zone<span style={{ color: '#fc692a' }}>*</span></label>
//             <div className="col-sm-8">
//               <input
//                 type="text"
//                   disabled={showPopup}
//                 className="form-control"
//                 name="Zone_Name"
//                 value={zoneName}
//                 onChange={settextfield}
//                 placeholder="Zone"
//                 required
//               />
//             </div>
//           </div>

//           {/* Circle Dropdown (if visible) */}
//           {showCircle && (
//             <div className="row mb-3">
//               <label className="col-sm-4 col-form-label">Select Circle<span style={{ color: '#fc692a' }}>*</span></label>
//               <div className="col-sm-8">
//                 <select
//                   className="form-control"
//                   name="circleId"
//                     disabled={showPopup}
//                   value={formdata.circleId}
//                   onChange={changeCity}
//                   required
//                 >
//                   <option value="">-- Select --</option>
//                   {region.map((r) => (
//                     <option key={r.id} value={r.circleId}>
//                       {r.circleName}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             </div>
//           )}

//           {/* Circle Name */}
//           <div className="row mb-3">
//             <label className="col-sm-4 col-form-label">Circle Name<span style={{ color: '#fc692a' }}>*</span></label>
//             <div className="col-sm-8">
//               <input
//                 type="text"
//                   disabled={showPopup}
//                 className="form-control"
//                 name="circleName"
//                 value={circleName}
//                 onChange={settextfield}
//                 placeholder="Circle"
//                 required
//               />
//             </div>
//           </div>

//           {/* SSA */}
//           <div className="row mb-4">
//             <label className="col-sm-4 col-form-label">Select SSA<span style={{ color: '#fc692a' }}>*</span></label>
//             <div className="col-sm-8">
//               <select
//                 className="form-control"
//                 name="ssaId"
//                   disabled={showPopup}
//                 value={formdata.ssaId}
//                 onChange={setCity}
//                 required
//               >
//                 <option value="">-- Select --</option>
//                 {city.map((c) => (
//                   <option key={c.id} value={c.ssaId}>
//                     {c.ssaName}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>


//           {/* Submit Button */}
            
//         </div>

//         {checkboxValues && (
//   <>
//     {/* 1️⃣ Card - Category Wise Active POS */}
//     <div className="card mt-2 ms-5" style={{ background: "#f2f2f2" }}>
//       <div className="row m-2">
//         <input
//           className="form-check-input"
//           type="checkbox"
//           id="categoryWiseActivePosStatus"
//           name="categoryWiseActivePosStatus"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.categoryWiseActivePosStatus}
//           onChange={() => handleCheckboxChange("categoryWiseActivePosStatus")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox1">
//           Category Wise Active POS
//         </label>

//         <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="channelWiseReport"
//           name="channelWiseReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.channelWiseReport}
//           onChange={() => handleCheckboxChange("channelWiseReport")}
//         />
//         <label className="col-3 form-label" htmlFor="userManagementCheckbox1">
//           Channel Wise Report
//         </label>

//         <input
//           className="form-check-input"
//           type="checkbox"
//           id="dealerStatusReport"
//           name="dealerStatusReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.dealerStatusReport}
//           onChange={() => handleCheckboxChange("dealerStatusReport")}
//         />
//         <label className="col-3 form-label" htmlFor="reportsCheckbox1">
//           Dealer Status Report
//         </label>
//       </div>
 

//     {/* 2️⃣ Card - Dealer Creation Report */}

//       <div className="row m-2">
//         <input
//           className="form-check-input"
//           type="checkbox"
//           id="dealerCreationReport"
//           name="dealerCreationReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.dealerCreationReport}
//           onChange={() => handleCheckboxChange("dealerCreationReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox2">
//           Dealer Creation Report
//         </label>

//         <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="epinReport"
//           name="epinReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.epinReport}
//           onChange={() => handleCheckboxChange("epinReport")}
//         />
//         <label className="col-3 form-label" htmlFor="userManagementCheckbox2">
//           Epin Report
//         </label>

//         <input
//           className="form-check-input ms-0"
//           type="checkbox"
//           id="frcStvChannelReport"
//           name="frcStvChannelReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.frcStvChannelReport}
//           onChange={() => handleCheckboxChange("frcStvChannelReport")}
//         />
//         <label className="col-3 form-label" htmlFor="reportsCheckbox2">
//           FRC/STV Channel Report
//         </label>
//       </div>
 

//     {/* 3️⃣ Card - FRC/STV Report */}
 
//       <div className="row m-2">
//         <input
//           className="form-check-input "
//           type="checkbox"
//           id="frcStvReport"
//           name="frcStvReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.frcStvReport}
//           onChange={() => handleCheckboxChange("frcStvReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox3">
//           FRC/STV Report
//         </label>

//         <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="lowBalanceReport"
//           name="lowBalanceReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.lowBalanceReport}
//           onChange={() => handleCheckboxChange("lowBalanceReport")}
//         />
//         <label className="col-3 form-label" htmlFor="userManagementCheckbox3">
//           Low Balance Report
//         </label>

//         <input
//           className="form-check-input ms-0"
//           type="checkbox"
//           id="mnpCommissionReport"
//           name="mnpCommissionReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.mnpCommissionReport}
//           onChange={() => handleCheckboxChange("mnpCommissionReport")}
//         />
//         <label className="col-3 form-label" htmlFor="reportsCheckbox3">
//           MNP Commission Report
//         </label>
//       </div>


//     {/* 4️⃣ Card - MNP Report */}

//       <div className="row m-2">
//         <input
//           className="form-check-input "
//           type="checkbox"
//           id="mnpReport"
//           name="mnpReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.mnpReport}
//           onChange={() => handleCheckboxChange("mnpReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox4">
//           MNP Report
//         </label>

//         <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="portalTransactionReport"
//           name="portalTransactionReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.portalTransactionReport}
//           onChange={() => handleCheckboxChange("portalTransactionReport")}
//         />
//         <label className="col-3 form-label" htmlFor="userManagementCheckbox4">
//           Portal Transaction Report
//         </label>

//         <input
//           className="form-check-input ms-0"
//           type="checkbox"
//           id="pvStvReport"
//           name="pvStvReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.pvStvReport}
//           onChange={() => handleCheckboxChange("pvStvReport")}
//         />
//         <label className="col-3 form-label" htmlFor="reportsCheckbox4">
//           PV/STV Report
//         </label>
//       </div>


//     {/* 5️⃣ Card - Stock Allocation Report */}
 
//       <div className="row m-2">
//         <input
//           className="form-check-input "
//           type="checkbox"
//           id="stockAllocationReport"
//           name="stockAllocationReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.stockAllocationReport}
//           onChange={() => handleCheckboxChange("stockAllocationReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox5">
//           Stock Allocation Report
//         </label>

//         <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="salesReport"
//           name="salesReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.salesReport}
//           onChange={() => handleCheckboxChange("salesReport")}
//         />
//         <label className="col-3 form-label" htmlFor="userManagementCheckbox5">
//           Sales Report
//         </label>

//         <input
//           className="form-check-input ms-0"
//           type="checkbox"
//           id="salesReconciliationReport"
//           name="salesReconciliationReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.salesReconciliationReport}
//           onChange={() => handleCheckboxChange("salesReconciliationReport")}
//         />
//         <label className="col-3 form-label" htmlFor="reportsCheckbox5">
//           Sales Reconciliation Report
//         </label>
//       </div>


//     {/* 6️⃣ Card - SelfCare App Report */}

//       <div className="row m-2">
//         <input
//           className="form-check-input "
//           type="checkbox"
//           id="selfcareAppReport"
//           name="selfcareAppReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.selfcareAppReport}
//           onChange={() => handleCheckboxChange("selfcareAppReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox6">
//           SelfCare App Report
//         </label>

//         <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="topPerformerReport"
//           name="topPerformerReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.topPerformerReport}
//           onChange={() => handleCheckboxChange("topPerformerReport")}
//         />
//         <label className="col-3 form-label" htmlFor="userManagementCheckbox6">
//           Top Performer Report
//         </label>

//         <input
//           className="form-check-input ms-0"
//           type="checkbox"
//           id="walletPassbookReport"
//           name="walletPassbookReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.walletPassbookReport}
//           onChange={() => handleCheckboxChange("walletPassbookReport")}
//         />
//         <label className="col-3 form-label" htmlFor="reportsCheckbox6">
//           Wallet Passbook Report
//         </label>
//       </div>
   



//       <div className="row m-2">
//         <input
//           className="form-check-input "
//           type="checkbox"
//           id="walletAdjustmentReport"
//           name="walletAdjustmentReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.walletAdjustmentReport}
//           onChange={() => handleCheckboxChange("walletAdjustmentReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox7">
//           Wallet Adjustment Report
//         </label>

//          <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="thirteenDigitM2mReport"
//           name="thirteenDigitM2mReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.thirteenDigitM2mReport}
//           onChange={() => handleCheckboxChange("thirteenDigitM2mReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox7">
//        13Digitm2mreport
//         </label>



//          <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="simInventoryReport"
//           name="simInventoryReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.simInventory}
//           onChange={() => handleCheckboxChange("simInventoryReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox7">
//        Sim Inventory
//         </label>

//       </div>
//        <div className="row m-2">
//         <input
//           className="form-check-input "
//           type="checkbox"
//           id="simSwapReport"
//           name="simSwapReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.simSwapReport}
//           onChange={() => handleCheckboxChange("simSwapReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox7">
//          Sim Swap Report
//         </label>

//          <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="fancySaleReport"
//           name="fancySaleReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.fancySaleReport}
//           onChange={() => handleCheckboxChange("fancySaleReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox7">
//     Fancy Sales Report
//         </label>
      
//       </div>
//     </div>
//   </>
// )}
//     <div className="col-8  text-center mt-1 ">
// <button 
//   disabled={hrmsValid || showPopup} 
//   type="submit"  
//   className="px-3 py-1 text-white border-0 rounded" 
//   style={{ backgroundColor: "#fc692a" }}
// >
//   Register
// </button>
//     <button 
//  disabled={showPopup}
//   type="submit"  
//   className="px-3 ms-3  py-1 text-white border-0 rounded" 
//   style={{ backgroundColor: "#fc692a" }}
// >
//   Cancel
// </button>
//               </div>

//       </form>

//     </div>
//          {showPopup && (
//               <div className="popup mt-5" style={{width: '350px', marginLeft: '-150px', }}>
//                       <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 10px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
//                         <p>{message}</p>
//                         <button
//                           className='border-0 rounded text-white m-3 '
//                           onClick={handleOkPopup}>OK</button>
//                       </div>
//                     </div>
//           )}
//   </div>
// </div>

//     </>
//   );
// }
// if  ( roleid == "3"){
//   return (
//     <>

// <div className={`container  ${show ? '' : ''}`}  style={{marginLeft:"125px",marginTop:"75px"}}>

//   <div className="row card shadow border-rounded justify-content-center">
//     <div className="col-lg-10">

//  <h3 className="text-center rep-name mb-2 mt-3">Reports User Creation Form</h3>

 

//       <form onSubmit={handleSubmitt} autoComplete="off" className="row">

//         {/* Left Column */}
//         <div className="col-md-6 p-4">
//           <div className="mb-3 row">
//             <label className="col-sm-4 col-form-label">HRMS ID<span style={{ color: '#fc692a' }}>*</span></label>
//             <div className="col-sm-8">
//              <input
//       type="text"
//       className="form-control"
//       placeholder="Hrms Id"
//       name="hrmsId"
//         maxLength={10}       
//       value={formdata.hrmsId}
//            onChange={handlehrmsIdChange} 
//       // onChange={(e) => {
//       //   const value = e.target.value.replace(/[^0-9]/g, "");
//       //   settextfield({ target: { name: "hrmsId", value } });
//       // }}
//       required
//     />
//        {hrmsValid && <span style={{color:'#fc692a'}}>{hrmsError}</span>}
//     {hrmsNotValid && <span style={{color:'#fc692a'}}>Valid HrmsId</span>}
//             </div>
//           </div>
//   <div className="row mb-3">
//                   <label htmlFor="firstName" className="col-sm-4 col-form-label">User Name<span style={{ color: '#fc692a' }}>*</span></label>
//                   <div className="col-sm-8">
//                    <input
//   type="text"
//   className="form-control"
//   name="username"
//   value={formdata.username}
//   onChange={HandleName1}
//   placeholder="User Name"
//   required
// />


//                   </div>
//                 </div>
//           <div className="mb-3 row">
//             <label className="col-sm-4 col-form-label">First Name<span style={{ color: '#fc692a' }}>*</span></label>
//             <div className="col-sm-8">
//               <input  disabled={showPopup} type="text" className="form-control" name="firstName" value={formdata.firstName} onChange={HandleName} placeholder="First Name" required />
//             </div>
//           </div>

//           <div className="mb-3 row">
//             <label className="col-sm-4 col-form-label">Last Name<span style={{ color: '#fc692a' }}>*</span></label>
//             <div className="col-sm-8">
//               <input   disabled={showPopup}type="text" className="form-control" name="lastName" value={formdata.lastName} onChange={HandleName} placeholder="Last Name" required />
//             </div>
//           </div>

//                 <div className="row mb-3">
//             <label className="col-sm-4 col-form-label">Designation<span style={{ color: '#fc692a' }}>*</span></label>
//             <div className="col-sm-8">
//               <input
//                 type="text"
//                   disabled={showPopup}
//                 className="form-control"
//                 name="designation"
//                 value={formdata.designation}
//                 onChange={settextfield1}
//                 placeholder="Designation"
//                 required
//               />
//             </div>
//           </div>



//           <div className="row mb-3">
//   <label className="col-sm-4 col-form-label">
//     Email Id<span style={{ color: '#fc692a' }}>*</span>
//   </label>
//   <div className="col-sm-8">
//     <input
//       type="email"
//       disabled={showPopup}
//       className="form-control"
//       name="email"
//       value={formdata.email}
//     onChange={settextgmail}
//       placeholder="Enter Email Id"
//       required
//       pattern="[a-zA-Z0-9._%+-]+@gmail\.com"
//       title="Email must be a valid Gmail address (e.g., example@gmail.com)"
//     />
//   </div>
// </div>
//           <div className="mb-3 row">
//             <label className="col-sm-4 col-form-label">Address<span style={{ color: '#fc692a' }}>*</span></label>
//             <div className="col-sm-8">
//               <input   disabled={showPopup}type="text" className="form-control" name="address" value={formdata.address}    onChange={settextfield2} placeholder="Address" required />
//             </div>
//           </div>

//           <div className="mb-3 row">
//             <label className="col-sm-4 col-form-label">Date of Birth<span style={{ color: '#fc692a' }}>*</span></label>
//             <div className="col-sm-8">
//               <input
//                 disabled={showPopup}
//                 type="date"
//                 className="form-control"
//                 name="dob"
//                 value={formdata.dob}
//                 onChange={HandleDatechange}
//                 required
//                 max={new Date(new Date().setFullYear(new Date().getFullYear() - 18)).toISOString().split("T")[0]}
//               />
//             </div>
//           </div>

//           <div className="mb-3 row">
//             <label className="col-sm-4 col-form-label">Login IP<span style={{ color: '#fc692a' }}>*</span></label>
//             <div className="col-sm-8">
//               <input
//   type="text"
//   disabled={showPopup}
//   className="form-control"
//   name="userIpAddress"
//   value={formdata.userIpAddress}
//   onChange={handleIpaddress}
//   placeholder="IP Address"
//   required
//   inputMode="numeric"
//   maxLength={15}
//   pattern="^172\.22\.9\.(25[0-5]|2[0-4][0-9]|1?[0-9]{1,2})$"
//   title="Only IPs in the 172.22.9.x range are allowed"
// />
//             </div>
//           </div>
//         </div>

//         {/* Right Column */}
//         <div className="col-md-6 p-4">
//           <div className="mb-3 row">
//             <label className="col-sm-4 col-form-label">Mobile Number<span style={{ color: '#fc692a' }}>*</span></label>
//             <div className="col-sm-8">
//               <input   disabled={showPopup} type="text" className="form-control" name="mobileNumber" value={formdata.mobileNumber} onChange={handleMobile} maxLength={10} required placeholder="Mobile Number" />
//             </div>
//             </div>
         
//               <div className="row mb-3">
//             <label className="col-sm-4 col-form-label">Pincode<span style={{ color: '#fc692a' }}>*</span></label>
//             <div className="col-sm-8">
//               <input
//                 type="text"
//                   disabled={showPopup}
//                 className="form-control"
//                 name="pincode"
//                 value={pincode}
//                 onChange={handlePin}
//                 minLength={6}
//                 maxLength={6}
//                 placeholder="Pincode"
//                 required
//               />
//             </div>
//           </div>
     
//           <div className="mb-3 row">
//             <label className="col-sm-4 col-form-label">User Level<span style={{ color: '#fc692a' }}>*</span></label>
//             <div className="col-sm-8">
//               <select   disabled={showPopup}className="form-select" name="roleId" value={formdata.roleId} onChange={setrole} required>
//                 <option>Select User Level</option>
//                 <option value="3">Ssa Level</option>
//               </select>
//             </div>
//           </div>

//           <div className="mb-3 row">
//             <label className="col-sm-4 col-form-label">Select Zone<span style={{ color: '#fc692a' }}>*</span></label>
//             <div className="col-sm-8">
//               <input  disabled={showPopup} type="text" className="form-control" name="Zone_Name" value={zoneName} onChange={settextfield} required placeholder="Zone" />
//             </div>
//           </div>

//           {showCircle && (
//             <div className="mb-3 row">
//               <label className="col-sm-4 col-form-label">Select Circle<span style={{ color: '#fc692a' }}>*</span></label>
//               <div className="col-sm-8">
//                 <select   disabled={showPopup}className="form-select" name="circleId" value={formdata.circleId} onChange={changeCity} required>
//                   <option value="">-- Select --</option>
//                   {region.map((r) => (
//                     <option key={r.id} value={r.circleId}>{r.circleName}</option>
//                   ))}
//                 </select>
//               </div>
//             </div>
//           )}

//           <div className="mb-3 row">
//             <label className="col-sm-4 col-form-label">Circle Name<span style={{ color: '#fc692a' }}>*</span></label>
//             <div className="col-sm-8">
//               <input  disabled={showPopup} type="text" className="form-control" name="circleName" value={circleName} onChange={settextfield} required placeholder="Circle" />
//             </div>
//           </div>

//           <div className="mb-3 row">
//             <label className="col-sm-4 col-form-label">Select SSA<span style={{ color: '#fc692a' }}>*</span></label>
//             <div className="col-sm-8">
//               <input  disabled={showPopup} type="text" className="form-control" name="ssaName" value={ssaName} onChange={settextfield} required placeholder="SSA" />
//             </div>
//           </div>
//            </div>
// {checkboxValues && (
//   <>
//     {/* 1️⃣ Card - Category Wise Active POS */}
//     <div className="card mt-2 ms-5" style={{ background: "#f2f2f2" }}>
//       <div className="row m-2">
//         <input
//           className="form-check-input"
//           type="checkbox"
//           id="categoryWiseActivePosStatus"
//           name="categoryWiseActivePosStatus"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.categoryWiseActivePosStatus}
//           onChange={() => handleCheckboxChange("categoryWiseActivePosStatus")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox1">
//           Category Wise Active POS
//         </label>

//         <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="channelWiseReport"
//           name="channelWiseReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.channelWiseReport}
//           onChange={() => handleCheckboxChange("channelWiseReport")}
//         />
//         <label className="col-3 form-label" htmlFor="userManagementCheckbox1">
//           Channel Wise Report
//         </label>

//         <input
//           className="form-check-input"
//           type="checkbox"
//           id="dealerStatusReport"
//           name="dealerStatusReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.dealerStatusReport}
//           onChange={() => handleCheckboxChange("dealerStatusReport")}
//         />
//         <label className="col-3 form-label" htmlFor="reportsCheckbox1">
//           Dealer Status Report
//         </label>
//       </div>
 

//     {/* 2️⃣ Card - Dealer Creation Report */}

//       <div className="row m-2">
//         <input
//           className="form-check-input"
//           type="checkbox"
//           id="walletStockCheckCheckbox2"
//           name="dealerCreationReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.dealerCreationReport}
//           onChange={() => handleCheckboxChange("dealerCreationReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox2">
//           Dealer Creation Report
//         </label>

//         <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="epinReport"
//           name="epinReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.epinReport}
//           onChange={() => handleCheckboxChange("epinReport")}
//         />
//         <label className="col-3 form-label" htmlFor="userManagementCheckbox2">
//           Epin Report
//         </label>

//         <input
//           className="form-check-input ms-0"
//           type="checkbox"
//           id="frcStvChannelReport"
//           name="frcStvChannelReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.frcStvChannelReport}
//           onChange={() => handleCheckboxChange("frcStvChannelReport")}
//         />
//         <label className="col-3 form-label" htmlFor="reportsCheckbox2">
//           FRC/STV Channel Report
//         </label>
//       </div>
 

//     {/* 3️⃣ Card - FRC/STV Report */}
 
//       <div className="row m-2">
//         <input
//           className="form-check-input "
//           type="checkbox"
//           id="frcStvReport"
//           name="frcStvReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.frcStvReport}
//           onChange={() => handleCheckboxChange("frcStvReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox3">
//           FRC/STV Report
//         </label>

//         <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="lowBalanceReport"
//           name="lowBalanceReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.lowBalanceReport}
//           onChange={() => handleCheckboxChange("lowBalanceReport")}
//         />
//         <label className="col-3 form-label" htmlFor="userManagementCheckbox3">
//           Low Balance Report
//         </label>

//         <input
//           className="form-check-input ms-0"
//           type="checkbox"
//           id="mnpCommissionReport"
//           name="mnpCommissionReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.mnpCommissionReport}
//           onChange={() => handleCheckboxChange("mnpCommissionReport")}
//         />
//         <label className="col-3 form-label" htmlFor="reportsCheckbox3">
//           MNP Commission Report
//         </label>
//       </div>


//     {/* 4️⃣ Card - MNP Report */}

//       <div className="row m-2">
//         <input
//           className="form-check-input "
//           type="checkbox"
//           id="mnpReport"
//           name="mnpReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.mnpReport}
//           onChange={() => handleCheckboxChange("mnpReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox4">
//           MNP Report
//         </label>

//         {/* <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="userManagementCheckbox4"
//           name="portalTransactionReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.portalTransactionReport}
//           onChange={() => handleCheckboxChange("portalTransactionReport")}
//         />
//         <label className="col-3 form-label" htmlFor="userManagementCheckbox4">
//           Portal Transaction Report
//         </label> */}

//         <input
//           className="form-check-input ms-0"
//           type="checkbox"
//           id="pvStvReport"
//           name="pvStvReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.pvStvReport}
//           onChange={() => handleCheckboxChange("pvStvReport")}
//         />
//         <label className="col-3 form-label" htmlFor="reportsCheckbox4">
//           PV/STV Report
//         </label>
//           <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="salesReport"
//           name="salesReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.salesReport}
//           onChange={() => handleCheckboxChange("salesReport")}
//         />
//         <label className="col-3 form-label" htmlFor="userManagementCheckbox5">
//           Sales Report
//         </label>
//       </div>


//     {/* 5️⃣ Card - Stock Allocation Report */}
 
//       <div className="row m-2">
//         {/* <input
//           className="form-check-input "
//           type="checkbox"
//           id="walletStockCheckCheckbox5"
//           name="stockAllocationReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.stockAllocationReport}
//           onChange={() => handleCheckboxChange("stockAllocationReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox5">
//           Stock Allocation Report
//         </label> */}

      

//         <input
//           className="form-check-input ms-0"
//           type="checkbox"
//           id="salesReconciliationReport"
//           name="salesReconciliationReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.salesReconciliationReport}
//           onChange={() => handleCheckboxChange("salesReconciliationReport")}
//         />
//         <label className="col-3 form-label" htmlFor="reportsCheckbox5">
//           Sales Reconciliation Report
//         </label>
//           <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="topPerformerReport"
//           name="topPerformerReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.topPerformerReport}
//           onChange={() => handleCheckboxChange("topPerformerReport")}
//         />
//         <label className="col-3 form-label" htmlFor="userManagementCheckbox6">
//           Top Performer Report
//         </label>
//           <input
//           className="form-check-input ms-0"
//           type="checkbox"
//           id="walletPassbookReport"
//           name="walletPassbookReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.walletPassbookReport}
//           onChange={() => handleCheckboxChange("walletPassbookReport")}
//         />
//         <label className="col-3 form-label" htmlFor="reportsCheckbox6">
//           Wallet Passbook Report
//         </label>
//       </div>


//     {/* 6️⃣ Card - SelfCare App Report */}

//       <div className="row m-2">


//         {/* <input
//           className="form-check-input "
//           type="checkbox"
//           id="walletStockCheckCheckbox6"
//           name="selfcareAppReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.selfcareAppReport}
//           onChange={() => handleCheckboxChange("selfcareAppReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox6">
//           SelfCare App Report
//         </label> */}

      

      
//       </div>
   



//       <div className="row m-2">
//         <input
//           className="form-check-input "
//           type="checkbox"
//           id="walletAdjustmentReport"
//           name="walletAdjustmentReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.walletAdjustmentReport}
//           onChange={() => handleCheckboxChange("walletAdjustmentReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox7">
//           Wallet Adjustment Report
//         </label>

//          <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="thirteenDigitM2mReport"
//           name="thirteenDigitM2mReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.thirteenDigitM2mReport}
//           onChange={() => handleCheckboxChange("thirteenDigitM2mReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox7">
//        13Digitm2mreport
//         </label>
// {/* 
//          <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="walletStockCheckCheckbox7"
//           name="simInventoryReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.simInventoryReport}
//           onChange={() => handleCheckboxChange("simInventoryReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox7">
//        Sim Inventory
//         </label> */}
//       </div>
//        <div className="row m-2">
//         <input
//           className="form-check-input "
//           type="checkbox"
//           id="simSwapReport"
//           name="simSwapReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.simSwapReport}
//           onChange={() => handleCheckboxChange("simSwapReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox7">
//          Sim Swap Report
//         </label>

//          <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="fancySaleReport"
//           name="fancySaleReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.fancySaleReport}
//           onChange={() => handleCheckboxChange("fancySaleReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox7">
//     Fancy Sales Report
//         </label>
      
//       </div>
//     </div>
//   </>
// )}

  

//                  <div className="col-8  text-center mt-1 mb-3">
// <button 
//   disabled={hrmsValid || showPopup} 
//   type="submit"  
//   className="px-3 py-1 text-white border-0 rounded" 
//   style={{ backgroundColor: "#fc692a" }}
// >
//   Register
// </button>
//     <button 
//  disabled={showPopup}
//   type="submit"  
//   className="px-3 ms-3 mt-4 py-1 text-white border-0 rounded" 
//   style={{ backgroundColor: "#fc692a" }}
// >
//   Cancel
// </button>

//               </div>
     
//       </form>
//     </div>
//              {showPopup && (
//               <div className="popup mt-5" style={{width: '350px', marginLeft: '-150px', }}>
//                       <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 10px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
//                         <p>{message}</p>
//                         <button
//                           className='border-0 rounded text-white m-3 '
//                           onClick={handleOkPopup}>OK</button>
//                       </div>
//                     </div>
//           )}
//   </div>
// </div>

//     </>
//   );
// }
// if  ( roleid == "6" || roleid == "4" || roleid == "5" ){
//   return (
//  <>

// <div className={`container  ${show ? '' : ''}`}  style={{marginLeft:"125px",marginTop:"75px"}}>

//   <div className="row card shadow border-rounded justify-content-center">
//     <div className="col-lg-10">

//  <h3 className="text-center rep-name mb-2 mt-3">Reports User Creation Form</h3>


//         <form onSubmit={handleSubmitt} autoComplete="off">
//           <div className="row">
//             {/* LEFT COLUMN */}
//             <div className="col-md-6">
//               <div className="mb-3 row">
//                 <label className="col-sm-4 col-form-label">HRMS ID<span style={{ color: '#fc692a' }}>*</span></label>
//                 <div className="col-sm-8">
//                   <input
//       type="text"
//       className="form-control"
//       placeholder="HRMS ID"
//         maxLength={10}
//               onChange={handlehrmsIdChange}        
//       name="hrmsId"
//       value={formdata.hrmsId}
//       // onChange={(e) => {
//       //   const value = e.target.value.replace(/[^0-9]/g, "");
//       //   settextfield({ target: { name: "hrmsId", value } });
//       // }}
//       required
//     />
//       {hrmsValid && <span style={{color:'#fc692a'}}>{hrmsError}</span>}
//     {hrmsNotValid && <span style={{color:'#fc692a'}}>Valid HRMS ID</span>}
//                 </div>
//               </div>
//   <div className="row mb-3">
//                   <label htmlFor="firstName" className="col-sm-4 col-form-label">User Name<span style={{ color: '#fc692a' }}>*</span></label>
//                   <div className="col-sm-8">
//                  <input
//   type="text"
//   className="form-control"
//   name="username"
//   value={formdata.username}
//   onChange={HandleName1}
//   placeholder="User Name"
//   required
// />

//                   </div>
//                 </div>
//               <div className="mb-3 row">
//                 <label className="col-sm-4 col-form-label">First Name<span style={{ color: '#fc692a' }}>*</span></label>
//                 <div className="col-sm-8">
//                   <input  disabled={showPopup} type="text" className="form-control" name="firstName" value={formdata.firstName} onChange={HandleName} placeholder="First Name" required />
//                 </div>
//               </div>

//               <div className="mb-3 row">
//                 <label className="col-sm-4 col-form-label">Last Name<span style={{ color: '#fc692a' }}>*</span></label>
//                 <div className="col-sm-8">
//                   <input  disabled={showPopup} type="text" className="form-control" name="lastName" value={formdata.lastName} onChange={HandleName} placeholder="Last Name" required />
//                 </div>
//               </div>

//                 <div className="row mb-3">
//             <label className="col-sm-4 col-form-label">Designation<span style={{ color: '#fc692a' }}>*</span></label>
//             <div className="col-sm-8">
//               <input
//                 type="text"
//                   disabled={showPopup}
//                 className="form-control"
//                 name="designation"
//                 value={formdata.designation}
//                 onChange={settextfield}
//                 placeholder="Designation"
//                 required
//               />
//             </div>
//           </div>



//                 <div className="row mb-3">
//             <label className="col-sm-4 col-form-label">Email Id<span style={{ color: '#fc692a' }}>*</span></label>
//             <div className="col-sm-8">
//               <input
//                 type="text"
//                   disabled={showPopup}
//                 className="form-control"
//                 name="email"
//                 value={formdata.email}
//                 onChange={settextgmail}
//                 placeholder="Email Id"
//                 required
//               />
//             </div>
//           </div>
//               <div className="mb-3 row">
//                 <label className="col-sm-4 col-form-label">Address<span style={{ color: '#fc692a' }}>*</span></label>
//                 <div className="col-sm-8">
//                   <input  disabled={showPopup} type="text" className="form-control" name="address" value={formdata.address}    onChange={settextfield2} placeholder="Address" required />
//                 </div>
//               </div>

//               <div className="mb-3 row">
//                 <label className="col-sm-4 col-form-label">Date of Birth<span style={{ color: '#fc692a' }}>*</span></label>
//                 <div className="col-sm-8">
//                   <input type="date" className="form-control" name="dob" value={formdata.dob} onChange={HandleDatechange} required
//                     max={new Date(new Date().setFullYear(new Date().getFullYear() - 18)).toISOString().split("T")[0]} />
//                 </div>
//               </div>

//               <div className="mb-3 row">
//                 <label className="col-sm-4 col-form-label">Login IP<span style={{ color: '#fc692a' }}>*</span></label>
//                 <div className="col-sm-8">
//          <input
//   type="text"
//   disabled={showPopup}
//   className="form-control"
//   name="userIpAddress"
//   value={formdata.userIpAddress}
//   onChange={handleIpaddress}
//   placeholder="IP Address"
//   required
//   inputMode="numeric"
//   maxLength={15}
//   pattern="^172\.22\.9\.(25[0-5]|2[0-4][0-9]|1?[0-9]{1,2})$"
//   title="Only IPs in the 172.22.9.x range are allowed"
// />
//                 </div>
//               </div>
//             </div>

//             {/* RIGHT COLUMN */}
//             <div className="col-md-6">
//               <div className="mb-3 row">
//                 <label className="col-sm-4 col-form-label">Mobile Number<span style={{ color: '#fc692a' }}>*</span></label>
//                 <div className="col-sm-8">
//                   <input  disabled={showPopup} type="text" className="form-control" name="mobileNumber" value={formdata.mobileNumber} onChange={handleMobile} maxLength={10} required placeholder="Mobile Number" />
//                 </div>
//               </div>

//               <div className="mb-3 row">
//                 <label className="col-sm-4 col-form-label">Pincode<span style={{ color: '#fc692a' }}>*</span></label>
//                 <div className="col-sm-8">
//                   <input  disabled={showPopup} type="tel" className="form-control" name="pincode" value={pincode} onChange={handlePin} minLength={6} maxLength={6} required placeholder="Pincode" />
//                 </div>
//               </div>

//               <div className="mb-3 row">
//                 <label className="col-sm-4 col-form-label">User Level<span style={{ color: '#fc692a' }}>*</span></label>
//                 <div className="col-sm-8">
//                   <select  disabled={showPopup} className="form-select" name="roleId" value={formdata.roleId} onChange={setrole} required>
//                     <option>Select User Level</option>
//                     <option value="1">Zone Level</option>
//                     <option value="5">Corporate User</option>
//                   </select>
//                 </div>
//               </div>

//               {showzone && (
//                 <div className="mb-3 row">
//                   <label className="col-sm-4 col-form-label">Select Zone<span style={{ color: '#fc692a' }}>*</span></label>
//                   <div className="col-sm-8">
//                     <select   disabled={showPopup}name="zoneId" className="form-select" value={formdata.zoneId} onChange={changeHandler} required>
//                       <option value=""> -- Select -- </option>
//                       {zones.map((zone) => (
//                         <option key={zone.zoneId} value={zone.zoneId}>{zone.zoneName}</option>
//                       ))}
//                     </select>
//                   </div>
//                 </div>
//               )}

//               {/* {showCircle && (
//                 <div className="mb-3 row">
//                   <label className="col-sm-4 col-form-label">Select Circle<span style={{ color: '#fc692a' }}>*</span></label>
//                   <div className="col-sm-8">
//                     <select   disabled={showPopup}className="form-select" name="circleId" value={formdata.circleId} onChange={changeCity} required>
//                       <option value=""> -- Select -- </option>
//                       {region.map((regiondata) => (
//                         <option key={regiondata.id} value={regiondata.circleId}>{regiondata.circleName}</option>
//                       ))}
//                     </select>
//                   </div>
//                 </div>
//               )}

//               {showSsa && (
//                 <div className="mb-3 row">
//                   <label className="col-sm-4 col-form-label">Select SSA<span style={{ color: '#fc692a' }}>*</span></label>
//                   <div className="col-sm-8">
//                     <select  disabled={showPopup} className="form-select" name="ssaId" value={formdata.ssaId} onChange={setCity} required>
//                       <option value=""> -- Select -- </option>
//                       {city.map((cityes) => (
//                         <option key={cityes.id} value={cityes.ssaId}>{cityes.ssaName}</option>
//                       ))}
//                     </select>
//                   </div>
//                 </div>
//               )} */}



//             </div>
// {checkboxValues && (
//   <>
//     {/* 1️⃣ Card - Category Wise Active POS */}
//     <div className="card mt-2 ms-5" style={{ background: "#f2f2f2" }}>
//       <div className="row m-2">
//         <input
//           className="form-check-input"
//           type="checkbox"
//           id="categoryWiseActivePosStatus"
//           name="categoryWiseActivePosStatus"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.categoryWiseActivePosStatus}
//           onChange={() => handleCheckboxChange("categoryWiseActivePosStatus")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox1">
//           Category Wise Active POS
//         </label>

//         <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="channelWiseReport"
//           name="channelWiseReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.channelWiseReport}
//           onChange={() => handleCheckboxChange("channelWiseReport")}
//         />
//         <label className="col-3 form-label" htmlFor="userManagementCheckbox1">
//           Channel Wise Report
//         </label>

//         <input
//           className="form-check-input"
//           type="checkbox"
//           id="dealerStatusReport"
//           name="dealerStatusReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.dealerStatusReport}
//           onChange={() => handleCheckboxChange("dealerStatusReport")}
//         />
//         <label className="col-3 form-label" htmlFor="reportsCheckbox1">
//           Dealer Status Report
//         </label>
//       </div>
 

//     {/* 2️⃣ Card - Dealer Creation Report */}

//       <div className="row m-2">
//         <input
//           className="form-check-input"
//           type="checkbox"
//           id="dealerCreationReport"
//           name="dealerCreationReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.dealerCreationReport}
//           onChange={() => handleCheckboxChange("dealerCreationReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox2">
//           Dealer Creation Report
//         </label>

//         <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="epinReport"
//           name="epinReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.epinReport}
//           onChange={() => handleCheckboxChange("epinReport")}
//         />
//         <label className="col-3 form-label" htmlFor="userManagementCheckbox2">
//           Epin Report
//         </label>

//         <input
//           className="form-check-input ms-0"
//           type="checkbox"
//           id="frcStvChannelReport"
//           name="frcStvChannelReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.frcStvChannelReport}
//           onChange={() => handleCheckboxChange("frcStvChannelReport")}
//         />
//         <label className="col-3 form-label" htmlFor="reportsCheckbox2">
//           FRC/STV Channel Report
//         </label>
//       </div>
 

//     {/* 3️⃣ Card - FRC/STV Report */}
 
//       <div className="row m-2">
//         <input
//           className="form-check-input "
//           type="checkbox"
//           id="frcStvReport"
//           name="frcStvReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.frcStvReport}
//           onChange={() => handleCheckboxChange("frcStvReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox3">
//           FRC/STV Report
//         </label>

//         <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="lowBalanceReport"
//           name="lowBalanceReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.lowBalanceReport}
//           onChange={() => handleCheckboxChange("lowBalanceReport")}
//         />
//         <label className="col-3 form-label" htmlFor="userManagementCheckbox3">
//           Low Balance Report
//         </label>

//         <input
//           className="form-check-input ms-0"
//           type="checkbox"
//           id="mnpCommissionReport"
//           name="mnpCommissionReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.mnpCommissionReport}
//           onChange={() => handleCheckboxChange("mnpCommissionReport")}
//         />
//         <label className="col-3 form-label" htmlFor="reportsCheckbox3">
//           MNP Commission Report
//         </label>
//       </div>


//     {/* 4️⃣ Card - MNP Report */}

//       <div className="row m-2">
//         <input
//           className="form-check-input "
//           type="checkbox"
//           id="mnpReport"
//           name="mnpReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.mnpReport}
//           onChange={() => handleCheckboxChange("mnpReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox4">
//           MNP Report
//         </label>

//         <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="portalTransactionReport"
//           name="portalTransactionReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.portalTransactionReport}
//           onChange={() => handleCheckboxChange("portalTransactionReport")}
//         />
//         <label className="col-3 form-label" htmlFor="userManagementCheckbox4">
//           Portal Transaction Report
//         </label>

//         <input
//           className="form-check-input ms-0"
//           type="checkbox"
//           id="pvStvReport"
//           name="pvStvReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.pvStvReport}
//           onChange={() => handleCheckboxChange("pvStvReport")}
//         />
//         <label className="col-3 form-label" htmlFor="reportsCheckbox4">
//           PV/STV Report
//         </label>
//       </div>


//     {/* 5️⃣ Card - Stock Allocation Report */}
 
//       <div className="row m-2">
//         <input
//           className="form-check-input "
//           type="checkbox"
//           id="stockAllocationReport"
//           name="stockAllocationReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.stockAllocationReport}
//           onChange={() => handleCheckboxChange("stockAllocationReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox5">
//           Stock Allocation Report
//         </label>

//         <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="salesReport"
//           name="salesReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.salesReport}
//           onChange={() => handleCheckboxChange("salesReport")}
//         />
//         <label className="col-3 form-label" htmlFor="userManagementCheckbox5">
//           Sales Report
//         </label>

//         <input
//           className="form-check-input ms-0"
//           type="checkbox"
//           id="salesReconciliationReport"
//           name="salesReconciliationReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.salesReconciliationReport}
//           onChange={() => handleCheckboxChange("salesReconciliationReport")}
//         />
//         <label className="col-3 form-label" htmlFor="reportsCheckbox5">
//           Sales Reconciliation Report
//         </label>
//       </div>


//     {/* 6️⃣ Card - SelfCare App Report */}

//       <div className="row m-2">
//         <input
//           className="form-check-input "
//           type="checkbox"
//           id="selfcareAppReport"
//           name="selfcareAppReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.selfcareAppReport}
//           onChange={() => handleCheckboxChange("selfcareAppReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox6">
//           SelfCare App Report
//         </label>

//         <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="topPerformerReport"
//           name="topPerformerReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.topPerformerReport}
//           onChange={() => handleCheckboxChange("topPerformerReport")}
//         />
//         <label className="col-3 form-label" htmlFor="userManagementCheckbox6">
//           Top Performer Report
//         </label>

//         <input
//           className="form-check-input ms-0"
//           type="checkbox"
//           id="walletPassbookReport"
//           name="walletPassbookReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.walletPassbookReport}
//           onChange={() => handleCheckboxChange("walletPassbookReport")}
//         />
//         <label className="col-3 form-label" htmlFor="reportsCheckbox6">
//           Wallet Passbook Report
//         </label>
//       </div>
   



//       <div className="row m-2">
//         <input
//           className="form-check-input "
//           type="checkbox"
//           id="walletAdjustmentReport"
//           name="walletAdjustmentReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.walletAdjustmentReport}
//           onChange={() => handleCheckboxChange("walletAdjustmentReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox7">
//           Wallet Adjustment Report
//         </label>

//          <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="thirteenDigitM2mReport"
//           name="thirteenDigitM2mReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.thirteenDigitM2mReport}
//           onChange={() => handleCheckboxChange("thirteenDigitM2mReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox7">
//        13Digitm2mreport
//         </label>
//             <input
//           className="form-check-input "
//           type="checkbox"
//           id="simInventoryReport"
//           name="simInventoryReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.simInventoryReport}
//           onChange={() => handleCheckboxChange("simInventoryReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox7">
//        Sim Inventory Report
//         </label>
//       </div>


//  <div className="row m-2">
//         <input
//           className="form-check-input "
//           type="checkbox"
//           id="simSwapReport"
//           name="simSwapReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.simSwapReport}
//           onChange={() => handleCheckboxChange("simSwapReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox7">
//          Sim Swap Report
//         </label>

//          <input
//           className="form-check-input ms-5"
//           type="checkbox"
//           id="fancySaleReport"
//           name="fancySaleReport"
//           style={{ transform: "scale(0.8)" }}
//           checked={checkboxValues.fancySaleReport}
//           onChange={() => handleCheckboxChange("fancySaleReport")}
//         />
//         <label className="col-3 form-label" htmlFor="walletStockCheckCheckbox7">
//     Fancy Sales Report
//         </label>
      
//       </div>

     
//     </div>
//   </>
// )}
//           </div>

//                  <div className="col-8  text-center mt-3 mb-3">
// <button 
//   disabled={hrmsValid || showPopup} 
//   type="submit"  
//   className="px-3 py-1 text-white border-0 rounded" 
//   style={{ backgroundColor: "#fc692a" }}
// >
//   Register
// </button>
//     <button 
//  disabled={showPopup}
//   type="submit"  
//   className="px-3 ms-3 mt-4 py-1 text-white border-0 rounded" 
//   style={{ backgroundColor: "#fc692a" }}
// >
//   Cancel
// </button>

//               </div>

        
//         </form>
//       </div>
//     </div>
//   </div>

//   {showPopup && (
//               <div className="popup mt-5" style={{width: '350px', marginLeft: '-150px', }}>
//                       <div className="popup-content  d-flex justify-content-center align-items-center" style={{ boxShadow: '10px 40px 10px rgba(0, 0, 0, 0.1)', border: '1px solid #fc692a' }}>
//                         <p>{message}</p>
//                         <button
//                           className='border-0 rounded text-white m-3 '
//                           onClick={handleOkPopup}>OK</button>
//                       </div>
//                     </div>
//           )}

//     </>
//   );
// }

// }
// export default UserCreation;














import { useEffect, useState } from "react";
import "../App.css";
import '../pages/Usercreation.css';
import { getRouterUrl, getDburl } from '../components/configloader';

const UserCreation = () => {
  let roleid = localStorage.getItem('role_Id');
  let uname = localStorage.getItem('hrmsId');
  let username1 = localStorage.getItem('username');
  let zoneId = localStorage.getItem('zoneId');
  let zoneName = localStorage.getItem('zoneName');
  let circleId = localStorage.getItem('circleId');
  let ssaName = localStorage.getItem('ssaName');
  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState(false);
  let ssaId = localStorage.getItem('ssaId');
  let circleName = localStorage.getItem('circleName');
  const [show, setShow] = useState(true);
  const [showCircle, setshowCircle] = useState(false);
  const [showSsa, setshowSsa] = useState(false);
  const [hrmsError, setHrmsError] = useState("");
  const [showCircleName, setshowCircleName] = useState(false);
  const [showzoneName, setshowzoneName] = useState(false);
  const [showzone, setshowzone] = useState(false);
  const [checkboxValues, setCheckboxValues] = useState({
    categoryWiseActivePosStatus: false,
    channelWiseReport: false,
    dealerStatusReport: false,
    dealerCreationReport: false,
    epinReport: false,
    frcStvChannelReport: false,
    frcStvReport: false,
    lowBalanceReport: false,
    mnpCommissionReport: false,
    mnpReport: false,
    portalTransactionReport: false,
    pvStvReport: false,
    stockAllocationReport: false,
    salesReport: false,
    salesReconciliationReport: false,
    selfcareAppReport: false,
    topPerformerReport: false,
    walletPassbookReport: false,
    walletAdjustmentReport: false,
    thirteenDigitM2mReport: false,
    simInventoryReport: false,
    simSwapReport: false,
    fancySaleReport: false
  });

  const handleCheckboxChange = (key) => {
    setCheckboxValues(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const [selectedCircleName, setSelectedCircleName] = useState('');
  const [selectedSsaName, setSelectedSsaName] = useState('');
  const [zones, setzones] = useState([]);
  const [region, setregion] = useState([]);
  const [city, setcity] = useState([]);
  const [formdata, setformData] = useState({
    username: "",
    hrmsId: "",
    mobileNumber: "",
    firstName: "",
    lastName: "",
    status: "",
    roleId: "",
    createdBy: "",
    dob: "",
    address: "",
    userIpAddress: "",
    zoneId: "",
    ssaId: "",
    circleId: "",
    designation: "",
    email: "",
  });
  const [routerUrl, setRouterUrl] = useState("");
  const [dbUrl, setDbUrl] = useState("");

  // Common styles for all roles
  const containerStyle = {
    marginLeft: "40px",
    marginTop: "45px",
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

  const inputStyle = {
    borderRadius: "8px",
    border: "1px solid #e0e0e0",
    padding: "10px 12px",
    fontSize: "14px",
    transition: "all 0.3s ease"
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
        const dbUrl = await getDburl();
        setRouterUrl(url);
        setDbUrl(dbUrl);
      } catch (error) {
        console.error("Error fetching base URL:", error);
      }
    };

    fetchRouterUrl();
  }, []);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (formdata.hrmsId) {
        fetchHrmsData(formdata.hrmsId);
      } else {
        setHrmsError("");
      }
    }, 500);
    return () => clearTimeout(delayDebounce);
  }, [formdata.hrmsId]);

  const handlehrmsIdChange = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, "");
    setformData((prev) => ({
      ...prev,
      hrmsId: value
    }));
  };
  
  const HandleName1 = (e) => {
    const value = e.target.value;
    const regex = /^[A-Za-z0-9@_]*$/;
    if (regex.test(value)) {
      setformData({ ...formdata, username: value });
    }
  };

  const fetchHrmsData = async (hrmsId) => {
    try {
      const response = await fetch(`${routerUrl}/ctopup-api-reports/findGuiUser?hrmsId=${hrmsId}`);
      const data = await response.json();
      console.log(data);
      if (data.status === 200) {
        setHrmsError("HRMS ID Already Exist");
        setHrmsValid(true);
      } else {
        setHrmsError("");
        setHrmsValid(false);
      }
    } catch (error) {
      console.error('Error during registration:', error);
      setHrmsError("Error checking HrmsId");
    }
  };
  
  const { firstName, lastName, msisdn, role, citytype, hrmsId, password, email, gender, DOB, mobilenumber, ssaname, pincode, zonename, regionname, loginip } = formdata;
  const [hrmsValid, setHrmsValid] = useState(false);
  const [hrmsNotValid, setHrmsNotValid] = useState(false);
  const [usernameNotValid, setUsernameNotValid] = useState(false);
  const [inputValue, setInputValue] = useState();
  
  const changeHandler = e => {
    const { name, value } = e.target;
    if (e.target.value == '') {
      setformData({ ...formdata, [name]: value });
    } else {
      const zoneId = e.target.value;
      setformData({ ...formdata, [e.target.name]: e.target.value });
      console.log('Passing zoneId: ' + zoneId);
      fetch(`${dbUrl}/masterdata-db-api/zonebasedcircles?zoneId=${zoneId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      })
        .then((response) => response.json())
        .then((data) => {
          console.log('Success:', data.data);
          setregion(data.data);
          console.log(region);
        })
        .catch((error) => {
          console.error('Error:', error);
        });
    }
  }

  const setrole = async (e) => {
    setformData({ ...formdata, [e.target.name]: e.target.value })
    console.log(typeof (roleid));
    console.log(typeof (e.target.value));
    if (e.target.value == "5") {
      setshowzone(false);
      setshowCircle(false);
      setshowSsa(false);
    }
    else if (e.target.value == "1") {
      setshowSsa(true);
      setshowzone(true);
      setshowCircle(true);
    }
    else if (e.target.value == "2") {
      setshowSsa(false);
    }
    else if (e.target.value == "3" || e.target.value == "4") {
      setshowSsa(true);
    }
  };
  
  const settextfield1 = (e) => {
    const { name, value } = e.target;
    let filteredValue = value.replace(/[^0-9.]/g, "");
    filteredValue = filteredValue.replace(/\.{2,}/g, ".");
    const segments = filteredValue.split(".");
    const validSegments = segments.map((seg, index) => {
      if (seg === "") return "";
      const num = parseInt(seg, 10);
      if (!isNaN(num)) {
        return num > 255 ? "255" : num.toString();
      }
      return "";
    });
    let finalValue = validSegments.join(".");
    if (filteredValue.endsWith(".") && !finalValue.endsWith(".")) {
      finalValue += ".";
    }
    setformData({
      ...formdata,
      [name]: finalValue,
    });
  };

  useEffect(() => {
    if (roleid == "6" || roleid == "5" || roleid == "4") {
      fetch(dbUrl + '/masterdata-db-api/zones')
        .then((response) => response.json())
        .then((data) => {
          console.log('zones' + JSON.stringify(data.data));
          setzones(data.data);
        })
        .catch((err) => {
          console.log(err.message);
        });
    }
    else if (roleid == "1") {
      console.log('Passing zonename' + zonename)
      fetch(`${dbUrl}/masterdata-db-api/zonebasedcircles?zoneId=${zoneId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'applicazonestion/json',
        },
      })
        .then((response) => response.json())
        .then((data) => {
          console.log('Success:', data);
          setregion(data.data);
        })
        .catch((error) => {
          console.error('Error:', error);
        });
    }
    else if (roleid == "2") {
      console.log('Passing zonename' + zonename)
      fetch(dbUrl + `/masterdata-db-api/ssas?circleId=${circleId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      })
        .then((response) => response.json())
        .then((data) => {
          console.log('Success:', data);
          setcity(data.data);
        })
        .catch((error) => {
          console.error('Error:', error);
        });
    }
    else if (roleid == "3") {
      fetch(dbUrl + '/getSSAAPI?zoneId=' + zonename + '' + '&circleID=' + circleName + '')
        .then((response) => response.json())
        .then((data) => {
          console.log('zones' + JSON.stringify(data.data));
          setcity(data.data);
        })
        .catch((err) => {
          console.log(err.message);
        });
    }
  }, [dbUrl]);

  const changeCity = e => {
    console.log("Name:", e.target.name, "Value:", e.target.value);
    const selectedIndex = e.target.selectedIndex;
    const selectedOption = e.target.options[selectedIndex];
    const circleName = selectedOption.textContent || selectedOption.innerText;
    setSelectedCircleName(circleName);
    console.log('Selected Circle Name:', selectedOption.textContent || selectedOption.innerText);
    if (e.target.value === '') {
      setformData({ ...formdata, [e.target.name]: e.target.value });
    } else {
      const circlename = e.target.value;
      const zonename = formdata.salestype;
      console.log('Passing city zonename' + circlename)
      setformData({ ...formdata, [e.target.name]: e.target.value })
      console.log('Passing zonename' + zonename)
      fetch(dbUrl + `/masterdata-db-api/ssas?circleId=${circlename}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      })
        .then((response) => response.json())
        .then((data) => {
          console.log('Success:', data);
          setcity(data.data);
        })
        .catch((error) => {
          console.error('Error:', error);
        });
    }
  }
  
  const handleOkPopup = () => {
    window.location.reload("");
  }
  
  const setCity = e => {
    const city = e.target.value
    setformData({ ...formdata, [e.target.name]: e.target.value })
  }
  
  const settextfield = (e) => {
    const { name, value } = e.target;
    const allowedRegex = /^[A-Za-z\s]*$/;
    if (allowedRegex.test(value)) {
      setformData({
        ...formdata,
        [name]: value.trimStart(),
      });
    } else {
      console.log("Numbers and special characters are not allowed");
    }
  };

  const handleIpaddress = (e) => {
    const { name, value } = e.target;
    const allowedRegex = /^[0-9.]*$/;
    const ipRegex = /^172\.22\.9\.(25[0-5]|2[0-4][0-9]|1?[0-9]{1,2})$/;
    if (!allowedRegex.test(value)) return;
    setformData({
      ...formdata,
      [name]: value,
    });
    if (value && !ipRegex.test(value)) {
      console.log("Invalid IP range");
    }
  };

  const HandleDatechange = e => {
    setformData({
      ...formdata,
      [e.target.name]: e.target.value
    })
  }

  const HandleName = (e) => {
    const { name, value } = e.target;
    const allowedRegex = /^[A-Za-z\s]*$/;
    if (allowedRegex.test(value)) {
      setformData({
        ...formdata,
        [name]: value.trimStart(),
      });
    } else {
      console.log("Only alphabets are allowed in the first name");
    }
  };
  
  const handleMobile = (e) => {
    const { name, value } = e.target;
    const numberRegex = /^[0-9]*$/;
    if (numberRegex.test(value) && value.length <= 10) {
      setformData({
        ...formdata,
        [name]: value
      });
    } else {
      console.log("Only numbers are allowed and up to 10 digits");
    }
  };
  
  const handlePin = (e) => {
    const { name, value } = e.target;
    const numericValue = value.replace(/\D/g, "");
    setformData({
      ...formdata,
      [name]: numericValue
    });
  };
  
  const settextfield2 = (e) => {
    const { name, value } = e.target;
    const allowedRegex = /^[A-Za-z0-9\s/-]*$/;
    if (allowedRegex.test(value)) {
      setformData({
        ...formdata,
        [name]: value.trimStart(),
      });
    } else {
      console.log("Only letters, numbers, spaces, '/', and '-' are allowed");
    }
  };
  
  const settextgmail = (e) => {
    const { name, value } = e.target;
    const allowedRegex = /^[A-Za-z0-9@._]*$/;
    if (allowedRegex.test(value)) {
      setformData({
        ...formdata,
        [name]: value.trimStart(),
      });
    } else {
      console.log("Only letters, numbers, @, ., and _ are allowed");
    }
  };

  const handlecancel = () => {
    window.location.href = 'UserCreation';
  }

  const handleSubmitt = async (e) => {
    e.preventDefault();
    const registerUrl = routerUrl + "/ctopup-api-reports/usercreation";
    let regbodydata = {};
    
    if (roleid == '6') {
      regbodydata = {
        dob: formdata.dob,
        username: formdata.username,
        hrmsId: formdata.hrmsId,
        address: formdata.address,
        password: formdata.password,
        firstName: formdata.firstName,
        lastName: formdata.lastName,
        roleId: formdata.roleId,
        createdBy: username1,
        mobileNumber: formdata.mobileNumber,
        ssaId: formdata.ssaId,
        pincode: formdata.pincode,
        userIpAddress: formdata.userIpAddress,
        zoneId: formdata.zone_id,
        circleId: formdata.circleId,
        designation: formdata.designation,
        email: formdata.email,
        reportsPermission: {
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
          thirteenDigitM2MReport: checkboxValues.thirteenDigitM2mReport ? 1 : 0,
          simInventoryReport: checkboxValues.simInventoryReport ? 1 : 0,
          simSwapReport: checkboxValues.simSwapReport ? 1 : 0,
          fancySaleReport: checkboxValues.fancySaleReport ? 1 : 0,
        },
      };
    }
    else if (roleid == '1') {
      regbodydata = {
        dob: formdata.dob,
        username: formdata.username,
        hrmsId: formdata.hrmsId,
        address: formdata.address,
        password: formdata.password,
        firstName: formdata.firstName,
        lastName: formdata.lastName,
        roleId: formdata.roleId,
        createdBy: username1,
        mobileNumber: formdata.mobileNumber,
        ssaId: formdata.ssaId,
        pincode: formdata.pincode,
        userIpAddress: formdata.userIpAddress,
        zoneId: zoneId,
        circleId: formdata.circleId,
        designation: formdata.designation,
        email: formdata.email,
        reportsPermission: {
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
          thirteenDigitM2MReport: checkboxValues.thirteenDigitM2mReport ? 1 : 0,
          simInventoryReport: checkboxValues.simInventoryReport ? 1 : 0,
          simSwapReport: checkboxValues.simSwapReport ? 1 : 0,
          fancySaleReport: checkboxValues.fancySaleReport ? 1 : 0,
        },
      };
    }
    else if (roleid == '2') {
      regbodydata = {
        dob: formdata.dob,
        username: formdata.username,
        hrmsId: formdata.hrmsId,
        address: formdata.address,
        password: formdata.password,
        firstName: formdata.firstName,
        lastName: formdata.lastName,
        roleId: formdata.roleId,
        createdBy: username1,
        mobileNumber: formdata.mobileNumber,
        ssaId: formdata.ssaId,
        pincode: formdata.pincode,
        userIpAddress: formdata.userIpAddress,
        zoneId: zoneId,
        circleId: circleId,
        designation: formdata.designation,
        email: formdata.email,
        reportsPermission: {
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
          thirteenDigitM2MReport: checkboxValues.thirteenDigitM2mReport ? 1 : 0,
          simInventoryReport: checkboxValues.simInventoryReport ? 1 : 0,
          simSwapReport: checkboxValues.simSwapReport ? 1 : 0,
          fancySaleReport: checkboxValues.fancySaleReport ? 1 : 0,
        },
      };
    }
    else if (roleid == '3') {
      regbodydata = {
        dob: formdata.dob,
        username: formdata.username,
        hrmsId: formdata.hrmsId,
        address: formdata.address,
        password: formdata.password,
        firstName: formdata.firstName,
        lastName: formdata.lastName,
        roleId: formdata.roleId,
        createdBy: username1,
        mobileNumber: formdata.mobileNumber,
        ssaId: formdata.ssaId,
        pincode: formdata.pincode,
        userIpAddress: formdata.userIpAddress,
        zoneId: formdata.zoneId,
        circleId: formdata.circleId,
        designation: formdata.designation,
        email: formdata.email,
        reportsPermission: {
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
          pvStvReport: checkboxValues.pvStvReport ? 1 : 0,
          salesReport: checkboxValues.salesReport ? 1 : 0,
          salesReconciliationReport: checkboxValues.salesReconciliationReport ? 1 : 0,
          topPerformerReport: checkboxValues.topPerformerReport ? 1 : 0,
          walletPassbookReport: checkboxValues.walletPassbookReport ? 1 : 0,
          walletAdjustmentReport: checkboxValues.walletAdjustmentReport ? 1 : 0,
          thirteenDigitM2MReport: checkboxValues.thirteenDigitM2mReport ? 1 : 0,
          simSwapReport: checkboxValues.simSwapReport ? 1 : 0,
          fancySaleReport: checkboxValues.fancySaleReport ? 1 : 0,
        },
      };
    }
    else if (roleid == '4') {
      regbodydata = {
        dob: formdata.dob,
        username: formdata.username,
        hrmsId: formdata.hrmsId,
        address: formdata.address,
        password: formdata.password,
        firstName: formdata.firstName,
        lastName: formdata.lastName,
        roleId: formdata.roleId,
        createdBy: username1,
        mobileNumber: formdata.mobileNumber,
        ssaId: formdata.ssaId,
        pincode: formdata.pincode,
        userIpAddress: formdata.userIpAddress,
        zoneId: formdata.zoneId,
        circleId: formdata.circleId,
        designation: formdata.designation,
        email: formdata.email,
        reportsPermission: {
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
          thirteenDigitM2MReport: checkboxValues.thirteenDigitM2mReport ? 1 : 0,
          simInventoryReport: checkboxValues.simInventoryReport ? 1 : 0,
          simSwapReport: checkboxValues.simSwapReport ? 1 : 0,
          fancySaleReport: checkboxValues.fancySaleReport ? 1 : 0,
        },
      };
    }
    
    try {
      const senddatatoregapi = await fetch(registerUrl, {
        method: "POST",
        body: JSON.stringify(regbodydata),
        headers: {
          "Content-Type": "application/json",
        },
      });

      const regresposne = await senddatatoregapi.json();
      console.log('Final response:', JSON.stringify(regresposne));
      setMessage(regresposne.message);
      if (regresposne.status === 201) {
        setShowPopup(true);
      } else if (regresposne.status === 500) {
        setShowPopup(true);
        setTimeout(() => {
          window.location.href = 'Pagenotfound';
        }, 2000);
      } else if (
        regresposne.status === 404 ||
        regresposne.status === 400 ||
        regresposne.status === 409
      ) {
        setShowPopup(true);
      } else {
        setShowPopup(true);
      }
    } catch (error) {
      console.error('Error during registration:', error);
      setShowPopup(true);
    }
  };

  // Reports Permissions Component with 3-column grid layout
  const ReportsPermissions = () => (
    <div style={checkboxContainerStyle}>
      <h5 style={{ color: '#fc692a', marginBottom: '20px', fontWeight: '600' }}>Reports Permissions</h5>
      
      <div style={checkboxGridStyle}>
        {/* Row 1 - Column 1 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="categoryWiseActivePosStatus"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px" }}
            checked={checkboxValues.categoryWiseActivePosStatus}
            onChange={() => handleCheckboxChange("categoryWiseActivePosStatus")}
          />
          <label style={checkboxLabelStyle} htmlFor="categoryWiseActivePosStatus">
            Category Wise Active POS
          </label>
        </div>

        {/* Row 1 - Column 2 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="channelWiseReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px" }}
            checked={checkboxValues.channelWiseReport}
            onChange={() => handleCheckboxChange("channelWiseReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="channelWiseReport">
            Channel Wise Report
          </label>
        </div>

        {/* Row 1 - Column 3 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="dealerStatusReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px" }}
            checked={checkboxValues.dealerStatusReport}
            onChange={() => handleCheckboxChange("dealerStatusReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="dealerStatusReport">
            Dealer Status Report
          </label>
        </div>

        {/* Row 2 - Column 1 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="dealerCreationReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px" }}
            checked={checkboxValues.dealerCreationReport}
            onChange={() => handleCheckboxChange("dealerCreationReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="dealerCreationReport">
            Dealer Creation Report
          </label>
        </div>

        {/* Row 2 - Column 2 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="epinReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px" }}
            checked={checkboxValues.epinReport}
            onChange={() => handleCheckboxChange("epinReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="epinReport">
            Epin Report
          </label>
        </div>

        {/* Row 2 - Column 3 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="frcStvChannelReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px" }}
            checked={checkboxValues.frcStvChannelReport}
            onChange={() => handleCheckboxChange("frcStvChannelReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="frcStvChannelReport">
            FRC/STV Channel Report
          </label>
        </div>

        {/* Row 3 - Column 1 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="frcStvReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px" }}
            checked={checkboxValues.frcStvReport}
            onChange={() => handleCheckboxChange("frcStvReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="frcStvReport">
            FRC/STV Report
          </label>
        </div>

        {/* Row 3 - Column 2 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="lowBalanceReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px" }}
            checked={checkboxValues.lowBalanceReport}
            onChange={() => handleCheckboxChange("lowBalanceReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="lowBalanceReport">
            Low Balance Report
          </label>
        </div>

        {/* Row 3 - Column 3 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="mnpCommissionReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px" }}
            checked={checkboxValues.mnpCommissionReport}
            onChange={() => handleCheckboxChange("mnpCommissionReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="mnpCommissionReport">
            MNP Commission Report
          </label>
        </div>

        {/* Row 4 - Column 1 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="mnpReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px" }}
            checked={checkboxValues.mnpReport}
            onChange={() => handleCheckboxChange("mnpReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="mnpReport">
            MNP Report
          </label>
        </div>

        {/* Row 4 - Column 2 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="portalTransactionReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px" }}
            checked={checkboxValues.portalTransactionReport}
            onChange={() => handleCheckboxChange("portalTransactionReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="portalTransactionReport">
            Portal Transaction Report
          </label>
        </div>

        {/* Row 4 - Column 3 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="pvStvReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px" }}
            checked={checkboxValues.pvStvReport}
            onChange={() => handleCheckboxChange("pvStvReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="pvStvReport">
            PV/STV Report
          </label>
        </div>

        {/* Row 5 - Column 1 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="stockAllocationReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px" }}
            checked={checkboxValues.stockAllocationReport}
            onChange={() => handleCheckboxChange("stockAllocationReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="stockAllocationReport">
            Stock Allocation Report
          </label>
        </div>

        {/* Row 5 - Column 2 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="salesReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px" }}
            checked={checkboxValues.salesReport}
            onChange={() => handleCheckboxChange("salesReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="salesReport">
            Sales Report
          </label>
        </div>

        {/* Row 5 - Column 3 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="salesReconciliationReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px" }}
            checked={checkboxValues.salesReconciliationReport}
            onChange={() => handleCheckboxChange("salesReconciliationReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="salesReconciliationReport">
            Sales Reconciliation Report
          </label>
        </div>

        {/* Row 6 - Column 1 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="selfcareAppReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px" }}
            checked={checkboxValues.selfcareAppReport}
            onChange={() => handleCheckboxChange("selfcareAppReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="selfcareAppReport">
            SelfCare App Report
          </label>
        </div>

        {/* Row 6 - Column 2 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="topPerformerReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px" }}
            checked={checkboxValues.topPerformerReport}
            onChange={() => handleCheckboxChange("topPerformerReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="topPerformerReport">
            Top Performer Report
          </label>
        </div>

        {/* Row 6 - Column 3 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="walletPassbookReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px" }}
            checked={checkboxValues.walletPassbookReport}
            onChange={() => handleCheckboxChange("walletPassbookReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="walletPassbookReport">
            Wallet Passbook Report
          </label>
        </div>

        {/* Row 7 - Column 1 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="walletAdjustmentReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px" }}
            checked={checkboxValues.walletAdjustmentReport}
            onChange={() => handleCheckboxChange("walletAdjustmentReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="walletAdjustmentReport">
            Wallet Adjustment Report
          </label>
        </div>

        {/* Row 7 - Column 2 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="thirteenDigitM2mReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px" }}
            checked={checkboxValues.thirteenDigitM2mReport}
            onChange={() => handleCheckboxChange("thirteenDigitM2mReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="thirteenDigitM2mReport">
            13 Digit M2M Report
          </label>
        </div>

        {/* Row 7 - Column 3 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="simInventoryReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px" }}
            checked={checkboxValues.simInventoryReport}
            onChange={() => handleCheckboxChange("simInventoryReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="simInventoryReport">
            Sim Inventory Report
          </label>
        </div>

        {/* Row 8 - Column 1 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="simSwapReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px" }}
            checked={checkboxValues.simSwapReport}
            onChange={() => handleCheckboxChange("simSwapReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="simSwapReport">
            Sim Swap Report
          </label>
        </div>

        {/* Row 8 - Column 2 */}
        <div style={checkboxItemStyle}>
          <input
            className="form-check-input"
            type="checkbox"
            id="fancySaleReport"
            style={{ transform: "scale(1.2)", cursor: "pointer", marginRight: "10px" }}
            checked={checkboxValues.fancySaleReport}
            onChange={() => handleCheckboxChange("fancySaleReport")}
          />
          <label style={checkboxLabelStyle} htmlFor="fancySaleReport">
            Fancy Sales Report
          </label>
        </div>

        {/* Empty placeholder for alignment */}
        <div style={{ ...checkboxItemStyle, visibility: "hidden" }}>
          {/* Hidden placeholder to maintain 3-column layout */}
        </div>
      </div>
    </div>
  );

  if (roleid == "1") {
    return (
      <>
        <div style={containerStyle}>
          <div className="row justify-content-center">
            <div className="col-lg-11">
              <div style={cardStyle}>
                <h3 style={headerStyle}>Reports User Creation Form</h3>
                <form onSubmit={handleSubmitt} autoComplete="off">
                  <div className="row">
                    {/* Left Column */}
                    <div className="col-md-6">
                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>HRMS ID <span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            placeholder="Enter HRMS ID"
                            name="hrmsId"
                            maxLength={10}
                            value={formdata.hrmsId}
                            onChange={handlehrmsIdChange}
                            required
                          />
                          {hrmsValid && <small style={{ color: '#fc692a' }}>{hrmsError}</small>}
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>User Name<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="username"
                            value={formdata.username}
                            onChange={HandleName1}
                            placeholder="Enter User Name"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>First Name<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="firstName"
                            disabled={showPopup}
                            value={formdata.firstName}
                            onChange={HandleName}
                            placeholder="Enter First Name"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Last Name<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="lastName"
                            disabled={showPopup}
                            value={formdata.lastName}
                            onChange={HandleName}
                            placeholder="Enter Last Name"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Designation<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="designation"
                            disabled={showPopup}
                            value={formdata.designation}
                            onChange={settextfield}
                            placeholder="Enter Designation"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Email Id<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="email"
                            className="form-control"
                            style={inputStyle}
                            name="email"
                            disabled={showPopup}
                            value={formdata.email}
                            onChange={settextgmail}
                            placeholder="Enter Email Id"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Address<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="address"
                            disabled={showPopup}
                            value={formdata.address}
                            onChange={settextfield2}
                            placeholder="Enter Address"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Date of Birth<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="date"
                            className="form-control"
                            style={inputStyle}
                            name="dob"
                            disabled={showPopup}
                            value={formdata.dob}
                            onChange={HandleDatechange}
                            max={new Date(new Date().setFullYear(new Date().getFullYear() - 18)).toISOString().split("T")[0]}
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Login IP<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="userIpAddress"
                            disabled={showPopup}
                            value={formdata.userIpAddress}
                            onChange={handleIpaddress}
                            placeholder="IP Address"
                            required
                            maxLength={15}
                            pattern="^172\.22\.9\.(25[0-5]|2[0-4][0-9]|1?[0-9]{1,2})$"
                            title="Only IPs in the 172.22.9.x range are allowed"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Right Column */}
                    <div className="col-md-6">
                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Mobile Number<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="mobileNumber"
                            disabled={showPopup}
                            value={formdata.mobileNumber}
                            onChange={handleMobile}
                            placeholder="Mobile Number"
                            maxLength={10}
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Pincode<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="tel"
                            className="form-control"
                            style={inputStyle}
                            name="pincode"
                            value={pincode}
                            disabled={showPopup}
                            onChange={handlePin}
                            placeholder="Pincode"
                            minLength={6}
                            maxLength={6}
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>User Level<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <select
                            className="form-select"
                            style={inputStyle}
                            name="roleId"
                            disabled={showPopup}
                            value={formdata.roleId}
                            onChange={setrole}
                            required
                          >
                            <option value="">Select User Level</option>
                            <option value="2">Circle Level</option>
                            <option value="3">SSA Level</option>
                            <option value="4">Customer Care</option>
                          </select>
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Zone<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="Zone_Name"
                            disabled={showPopup}
                            value={zoneName}
                            onChange={settextfield}
                            placeholder="Zone"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Select Circle<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <select
                            className="form-select"
                            style={inputStyle}
                            name="circleId"
                            disabled={showPopup}
                            value={formdata.circleId}
                            onChange={changeCity}
                            required
                          >
                            <option value="">-- Select Circle --</option>
                            {region.map((r) => (
                              <option key={r.id} value={r.circleId}>
                                {r.circleName}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {showSsa && (
                        <div className="row mb-3 align-items-center">
                          <div className="col-sm-4">
                            <label style={labelStyle}>Select SSA<span style={{ color: '#fc692a' }}>*</span></label>
                          </div>
                          <div className="col-sm-8">
                            <select
                              className="form-select"
                              style={inputStyle}
                              name="ssaId"
                              disabled={showPopup}
                              value={formdata.ssaId}
                              onChange={setCity}
                              required
                            >
                              <option value="">-- Select SSA --</option>
                              {city.map((c) => (
                                <option key={c.id} value={c.ssaId}>
                                  {c.ssaName}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <ReportsPermissions />

                  <div className="text-center mt-4">
                    <button
                      disabled={hrmsValid || showPopup}
                      type="submit"
                      style={buttonStyle}
                      onMouseEnter={(e) => e.target.style.backgroundColor = "#e05a1f"}
                      onMouseLeave={(e) => e.target.style.backgroundColor = "#fc692a"}
                    >
                      Register
                    </button>
                    <button
                      disabled={showPopup}
                      type="button"
                      style={cancelButtonStyle}
                      onClick={handlecancel}
                      onMouseEnter={(e) => e.target.style.backgroundColor = "#e05a1f"}
                      onMouseLeave={(e) => e.target.style.backgroundColor = "#e05a1f"}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        {showPopup && (
          <div style={popupStyle}>
            <div style={popupContentStyle}>
              <p style={{ margin: 0, fontSize: "16px", color: "#333" }}>{message}</p>
              <button style={popupButtonStyle} onClick={handleOkPopup}>OK</button>
            </div>
          </div>
        )}
      </>
    );
  }

  if (roleid == "2") {
    return (
      <>
        <div style={containerStyle}>
          <div className="row justify-content-center">
            <div className="col-lg-11">
              <div style={cardStyle}>
                <h3 style={headerStyle}>Reports User Creation Form</h3>
                <form onSubmit={handleSubmitt} autoComplete="off">
                  <div className="row">
                    <div className="col-md-6">
                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>HRMS ID <span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            placeholder="HRMS ID"
                            name="hrmsId"
                            maxLength={10}
                            value={formdata.hrmsId}
                            onChange={handlehrmsIdChange}
                            required
                          />
                          {hrmsValid && <small style={{ color: '#fc692a' }}>{hrmsError}</small>}
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>User Name<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="username"
                            value={formdata.username}
                            onChange={HandleName1}
                            placeholder="User Name"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>First Name<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="firstName"
                            disabled={showPopup}
                            value={formdata.firstName}
                            onChange={HandleName}
                            placeholder="First Name"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Last Name<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="lastName"
                            disabled={showPopup}
                            value={formdata.lastName}
                            onChange={HandleName}
                            placeholder="Last Name"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Designation<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="designation"
                            disabled={showPopup}
                            value={formdata.designation}
                            onChange={settextfield}
                            placeholder="Designation"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Email Id<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="email"
                            className="form-control"
                            style={inputStyle}
                            name="email"
                            disabled={showPopup}
                            value={formdata.email}
                            onChange={settextgmail}
                            placeholder="Email Id"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Address<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="address"
                            disabled={showPopup}
                            value={formdata.address}
                            onChange={settextfield2}
                            placeholder="Address"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Date of Birth<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="date"
                            className="form-control"
                            style={inputStyle}
                            name="dob"
                            disabled={showPopup}
                            value={formdata.dob}
                            onChange={HandleDatechange}
                            max={new Date(new Date().setFullYear(new Date().getFullYear() - 18)).toISOString().split("T")[0]}
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Login IP<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="userIpAddress"
                            disabled={showPopup}
                            value={formdata.userIpAddress}
                            onChange={handleIpaddress}
                            placeholder="IP Address"
                            required
                            maxLength={15}
                            pattern="^172\.22\.9\.(25[0-5]|2[0-4][0-9]|1?[0-9]{1,2})$"
                            title="Only IPs in the 172.22.9.x range are allowed"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Mobile Number<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="mobileNumber"
                            disabled={showPopup}
                            value={formdata.mobileNumber}
                            onChange={handleMobile}
                            maxLength={10}
                            placeholder="Mobile Number"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Pincode<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="pincode"
                            value={pincode}
                            disabled={showPopup}
                            onChange={handlePin}
                            minLength={6}
                            maxLength={6}
                            placeholder="Pincode"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>User Level<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <select
                            className="form-select"
                            style={inputStyle}
                            name="roleId"
                            disabled={showPopup}
                            value={formdata.roleId}
                            onChange={setrole}
                            required
                          >
                            <option value="">Select Level</option>
                            <option value="3">SSA Level</option>
                          </select>
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Zone<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="Zone_Name"
                            disabled={showPopup}
                            value={zoneName}
                            onChange={settextfield}
                            placeholder="Zone"
                            required
                          />
                        </div>
                      </div>

                      {showCircle && (
                        <div className="row mb-3 align-items-center">
                          <div className="col-sm-4">
                            <label style={labelStyle}>Select Circle<span style={{ color: '#fc692a' }}>*</span></label>
                          </div>
                          <div className="col-sm-8">
                            <select
                              className="form-select"
                              style={inputStyle}
                              name="circleId"
                              disabled={showPopup}
                              value={formdata.circleId}
                              onChange={changeCity}
                              required
                            >
                              <option value="">-- Select Circle --</option>
                              {region.map((r) => (
                                <option key={r.id} value={r.circleId}>
                                  {r.circleName}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      )}

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Circle Name<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="circleName"
                            disabled={showPopup}
                            value={circleName}
                            onChange={settextfield}
                            placeholder="Circle"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Select SSA<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <select
                            className="form-select"
                            style={inputStyle}
                            name="ssaId"
                            disabled={showPopup}
                            value={formdata.ssaId}
                            onChange={setCity}
                            required
                          >
                            <option value="">-- Select SSA --</option>
                            {city.map((c) => (
                              <option key={c.id} value={c.ssaId}>
                                {c.ssaName}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  <ReportsPermissions />

                  <div className="text-center mt-4">
                    <button
                      disabled={hrmsValid || showPopup}
                      type="submit"
                      style={buttonStyle}
                      onMouseEnter={(e) => e.target.style.backgroundColor = "#e05a1f"}
                      onMouseLeave={(e) => e.target.style.backgroundColor = "#fc692a"}
                    >
                      Register
                    </button>
                    <button
                      disabled={showPopup}
                      type="button"
                      style={cancelButtonStyle}
                      onClick={handlecancel}
                      onMouseEnter={(e) => e.target.style.backgroundColor = "#e05a1f"}
                      onMouseLeave={(e) => e.target.style.backgroundColor = "#e05a1f"}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        {showPopup && (
          <div style={popupStyle}>
            <div style={popupContentStyle}>
              <p style={{ margin: 0, fontSize: "16px", color: "#333" }}>{message}</p>
              <button style={popupButtonStyle} onClick={handleOkPopup}>OK</button>
            </div>
          </div>
        )}
      </>
    );
  }

  if (roleid == "3") {
    return (
      <>
        <div style={containerStyle}>
          <div className="row justify-content-center">
            <div className="col-lg-11">
              <div style={cardStyle}>
                <h3 style={headerStyle}>Reports User Creation Form</h3>
                <form onSubmit={handleSubmitt} autoComplete="off">
                  <div className="row">
                    <div className="col-md-6">
                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>HRMS ID <span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            placeholder="HRMS ID"
                            name="hrmsId"
                            maxLength={10}
                            value={formdata.hrmsId}
                            onChange={handlehrmsIdChange}
                            required
                          />
                          {hrmsValid && <small style={{ color: '#fc692a' }}>{hrmsError}</small>}
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>User Name<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="username"
                            value={formdata.username}
                            onChange={HandleName1}
                            placeholder="User Name"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>First Name<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="firstName"
                            disabled={showPopup}
                            value={formdata.firstName}
                            onChange={HandleName}
                            placeholder="First Name"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Last Name<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="lastName"
                            disabled={showPopup}
                            value={formdata.lastName}
                            onChange={HandleName}
                            placeholder="Last Name"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Designation<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="designation"
                            disabled={showPopup}
                            value={formdata.designation}
                            onChange={settextfield1}
                            placeholder="Designation"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Email Id<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="email"
                            className="form-control"
                            style={inputStyle}
                            name="email"
                            disabled={showPopup}
                            value={formdata.email}
                            onChange={settextgmail}
                            placeholder="Email Id"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Address<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="address"
                            disabled={showPopup}
                            value={formdata.address}
                            onChange={settextfield2}
                            placeholder="Address"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Date of Birth<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="date"
                            className="form-control"
                            style={inputStyle}
                            name="dob"
                            disabled={showPopup}
                            value={formdata.dob}
                            onChange={HandleDatechange}
                            max={new Date(new Date().setFullYear(new Date().getFullYear() - 18)).toISOString().split("T")[0]}
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Login IP<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="userIpAddress"
                            disabled={showPopup}
                            value={formdata.userIpAddress}
                            onChange={handleIpaddress}
                            placeholder="IP Address"
                            required
                            maxLength={15}
                            pattern="^172\.22\.9\.(25[0-5]|2[0-4][0-9]|1?[0-9]{1,2})$"
                            title="Only IPs in the 172.22.9.x range are allowed"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Mobile Number<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="mobileNumber"
                            disabled={showPopup}
                            value={formdata.mobileNumber}
                            onChange={handleMobile}
                            maxLength={10}
                            placeholder="Mobile Number"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Pincode<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="pincode"
                            value={pincode}
                            disabled={showPopup}
                            onChange={handlePin}
                            minLength={6}
                            maxLength={6}
                            placeholder="Pincode"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>User Level<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <select
                            className="form-select"
                            style={inputStyle}
                            name="roleId"
                            disabled={showPopup}
                            value={formdata.roleId}
                            onChange={setrole}
                            required
                          >
                            <option value="">Select User Level</option>
                            <option value="3">SSA Level</option>
                          </select>
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Zone<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="Zone_Name"
                            disabled={showPopup}
                            value={zoneName}
                            onChange={settextfield}
                            placeholder="Zone"
                            required
                          />
                        </div>
                      </div>

                      {showCircle && (
                        <div className="row mb-3 align-items-center">
                          <div className="col-sm-4">
                            <label style={labelStyle}>Select Circle<span style={{ color: '#fc692a' }}>*</span></label>
                          </div>
                          <div className="col-sm-8">
                            <select
                              className="form-select"
                              style={inputStyle}
                              name="circleId"
                              disabled={showPopup}
                              value={formdata.circleId}
                              onChange={changeCity}
                              required
                            >
                              <option value="">-- Select Circle --</option>
                              {region.map((r) => (
                                <option key={r.id} value={r.circleId}>
                                  {r.circleName}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      )}

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Circle Name<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="circleName"
                            disabled={showPopup}
                            value={circleName}
                            onChange={settextfield}
                            placeholder="Circle"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>SSA Name<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="ssaName"
                            disabled={showPopup}
                            value={ssaName}
                            onChange={settextfield}
                            placeholder="SSA"
                            required
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <ReportsPermissions />

                  <div className="text-center mt-4">
                    <button
                      disabled={hrmsValid || showPopup}
                      type="submit"
                      style={buttonStyle}
                      onMouseEnter={(e) => e.target.style.backgroundColor = "#e05a1f"}
                      onMouseLeave={(e) => e.target.style.backgroundColor = "#fc692a"}
                    >
                      Register
                    </button>
                    <button
                      disabled={showPopup}
                      type="button"
                      style={cancelButtonStyle}
                      onClick={handlecancel}
                      onMouseEnter={(e) => e.target.style.backgroundColor = "#e05a1f"}
                      onMouseLeave={(e) => e.target.style.backgroundColor = "#e05a1f"}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        {showPopup && (
          <div style={popupStyle}>
            <div style={popupContentStyle}>
              <p style={{ margin: 0, fontSize: "16px", color: "#333" }}>{message}</p>
              <button style={popupButtonStyle} onClick={handleOkPopup}>OK</button>
            </div>
          </div>
        )}
      </>
    );
  }

  if (roleid == "6" || roleid == "4" || roleid == "5") {
    return (
      <>
        <div style={containerStyle}>
          <div className="row justify-content-center">
            <div className="col-lg-11">
              <div style={cardStyle}>
                <h3 style={headerStyle}>Reports User Creation Form</h3>
                <form onSubmit={handleSubmitt} autoComplete="off">
                  <div className="row">
                    <div className="col-md-6">
                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>HRMS ID <span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            placeholder="HRMS ID"
                            maxLength={10}
                            name="hrmsId"
                            value={formdata.hrmsId}
                            onChange={handlehrmsIdChange}
                            required
                          />
                          {hrmsValid && <small style={{ color: '#fc692a' }}>{hrmsError}</small>}
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>User Name<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="username"
                            value={formdata.username}
                            onChange={HandleName1}
                            placeholder="User Name"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>First Name<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="firstName"
                            disabled={showPopup}
                            value={formdata.firstName}
                            onChange={HandleName}
                            placeholder="First Name"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Last Name<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="lastName"
                            disabled={showPopup}
                            value={formdata.lastName}
                            onChange={HandleName}
                            placeholder="Last Name"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Designation<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="designation"
                            disabled={showPopup}
                            value={formdata.designation}
                            onChange={settextfield}
                            placeholder="Designation"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Email Id<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="email"
                            className="form-control"
                            style={inputStyle}
                            name="email"
                            disabled={showPopup}
                            value={formdata.email}
                            onChange={settextgmail}
                            placeholder="Email Id"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Address<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="address"
                            disabled={showPopup}
                            value={formdata.address}
                            onChange={settextfield2}
                            placeholder="Address"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Date of Birth<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="date"
                            className="form-control"
                            style={inputStyle}
                            name="dob"
                            value={formdata.dob}
                            onChange={HandleDatechange}
                            max={new Date(new Date().setFullYear(new Date().getFullYear() - 18)).toISOString().split("T")[0]}
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Login IP<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="userIpAddress"
                            disabled={showPopup}
                            value={formdata.userIpAddress}
                            onChange={handleIpaddress}
                            placeholder="IP Address"
                            required
                            maxLength={15}
                            pattern="^172\.22\.9\.(25[0-5]|2[0-4][0-9]|1?[0-9]{1,2})$"
                            title="Only IPs in the 172.22.9.x range are allowed"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Mobile Number<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="text"
                            className="form-control"
                            style={inputStyle}
                            name="mobileNumber"
                            disabled={showPopup}
                            value={formdata.mobileNumber}
                            onChange={handleMobile}
                            maxLength={10}
                            placeholder="Mobile Number"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>Pincode<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <input
                            type="tel"
                            className="form-control"
                            style={inputStyle}
                            name="pincode"
                            value={pincode}
                            disabled={showPopup}
                            onChange={handlePin}
                            minLength={6}
                            maxLength={6}
                            placeholder="Pincode"
                            required
                          />
                        </div>
                      </div>

                      <div className="row mb-3 align-items-center">
                        <div className="col-sm-4">
                          <label style={labelStyle}>User Level<span style={{ color: '#fc692a' }}>*</span></label>
                        </div>
                        <div className="col-sm-8">
                          <select
                            className="form-select"
                            style={inputStyle}
                            name="roleId"
                            disabled={showPopup}
                            value={formdata.roleId}
                            onChange={setrole}
                            required
                          >
                            <option value="">Select User Level</option>
                            <option value="1">Zone Level</option>
                            <option value="5">Corporate User</option>
                          </select>
                        </div>
                      </div>

                      {showzone && (
                        <div className="row mb-3 align-items-center">
                          <div className="col-sm-4">
                            <label style={labelStyle}>Select Zone<span style={{ color: '#fc692a' }}>*</span></label>
                          </div>
                          <div className="col-sm-8">
                            <select
                              name="zoneId"
                              className="form-select"
                              style={inputStyle}
                              disabled={showPopup}
                              value={formdata.zoneId}
                              onChange={changeHandler}
                              required
                            >
                              <option value="">-- Select Zone --</option>
                              {zones.map((zone) => (
                                <option key={zone.zoneId} value={zone.zoneId}>{zone.zoneName}</option>
                              ))}
                            </select>
                          </div>
                        </div>
                      )}

                      {showCircle && (
                        <div className="row mb-3 align-items-center">
                          <div className="col-sm-4">
                            <label style={labelStyle}>Select Circle<span style={{ color: '#fc692a' }}>*</span></label>
                          </div>
                          <div className="col-sm-8">
                            <select
                              className="form-select"
                              style={inputStyle}
                              name="circleId"
                              disabled={showPopup}
                              value={formdata.circleId}
                              onChange={changeCity}
                              required
                            >
                              <option value="">-- Select Circle --</option>
                              {region.map((regiondata) => (
                                <option key={regiondata.id} value={regiondata.circleId}>{regiondata.circleName}</option>
                              ))}
                            </select>
                          </div>
                        </div>
                      )}

                      {showSsa && (
                        <div className="row mb-3 align-items-center">
                          <div className="col-sm-4">
                            <label style={labelStyle}>Select SSA<span style={{ color: '#fc692a' }}>*</span></label>
                          </div>
                          <div className="col-sm-8">
                            <select
                              className="form-select"
                              style={inputStyle}
                              name="ssaId"
                              disabled={showPopup}
                              value={formdata.ssaId}
                              onChange={setCity}
                              required
                            >
                              <option value="">-- Select SSA --</option>
                              {city.map((cityes) => (
                                <option key={cityes.id} value={cityes.ssaId}>{cityes.ssaName}</option>
                              ))}
                            </select>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <ReportsPermissions />

                  <div className="text-center mt-4">
                    <button
                      disabled={hrmsValid || showPopup}
                      type="submit"
                      style={buttonStyle}
                      onMouseEnter={(e) => e.target.style.backgroundColor = "#e05a1f"}
                      onMouseLeave={(e) => e.target.style.backgroundColor = "#fc692a"}
                    >
                      Register
                    </button>
                    <button
                      disabled={showPopup}
                      type="button"
                      style={cancelButtonStyle}
                      onClick={handlecancel}
                      onMouseEnter={(e) => e.target.style.backgroundColor = "#e05a1f"}
                      onMouseLeave={(e) => e.target.style.backgroundColor = "#e05a1f"}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        {showPopup && (
          <div style={popupStyle}>
            <div style={popupContentStyle}>
              <p style={{ margin: 0, fontSize: "16px", color: "#333" }}>{message}</p>
              <button style={popupButtonStyle} onClick={handleOkPopup}>OK</button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}

export default UserCreation;