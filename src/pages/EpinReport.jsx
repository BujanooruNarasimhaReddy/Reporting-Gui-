import React, { useEffect, useRef, useState } from "react";
import "../App.css";

import format from "date-fns/format";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { DateRangePicker } from "react-date-range";
import { useForm } from "react-hook-form";
import Sidebar from "../components/sidebar/Sidebar";
import MaterialTable from "material-table";
import { ThemeProvider, createTheme } from "@mui/material";
import { getDburl, getRouterUrl } from "../components/configloader";

function EpinReport() {
  const [showPopup, setShowPopup] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [selectedCircleName, setSelectedCircleName] = useState("");
  const [selectedSsaName, setSelectedSsaName] = useState("");
  const [showzonename, setshowzonename] = useState(false);
  const [category, setcateogry] = useState([]);
  const [showzoneid, setshowzoneid] = useState(false);
  const [showcirclename, setshowcirclename] = useState(false);
  const [showcircleid, setshowcircleid] = useState(false);
  const [showssaid, setshowssaid] = useState(false);
  const [showssaname, setshowssaname] = useState(false);
  const [showmsisdn, setshowmsisdn] = useState(false);
  const [message, setMessage] = useState(false);
  const [showTable1, setShowTable1] = useState(false);

  const defaultMaterialTheme = createTheme();
  const [summary, setsummary] = useState("Summary");
  const [value, setValue] = useState("Alldealers");
  const [status, setstatus] = useState("Successful");
  const [zones, setzones] = useState([]);
  const [region, setregion] = useState([]);
  const [city, setcity] = useState([]);
  const [dealers, setdealer] = useState([]);

  let role_Id = localStorage.getItem("role_Id");
  let zonename = localStorage.getItem("zoneName");
  let regionname = localStorage.getItem("regionname");
  let ssaname = localStorage.getItem("ssaName");
  let circleName = localStorage.getItem("circleName");
  let ZoneId = localStorage.getItem("zoneId");
  let CircleId = localStorage.getItem("circleId");
  let ssaId = localStorage.getItem("ssaId");

  console.log("role_Id" + role_Id);
  console.log("regionname" + regionname);
  console.log("zonename" + zonename);
  console.log("ssaname" + ssaname);
  console.log("ZoneId" + ZoneId);
  console.log("circleName" + circleName);

  const handleOkPopup = () => {
    setLoading(false);
    window.location.href = "EpinReport";
  };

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

  useEffect(() => {
    if (role_Id == "1") {
      setshowzonename(true);
      setshowzoneid(false);
      setshowcirclename(false);
      setshowcircleid(true);
      setshowssaid(true);
      setshowssaname(false);
    } else if (role_Id == "2") {
      setshowzonename(true);
      setshowzoneid(false);
      setshowcirclename(true);
      setshowcircleid(false);
      setshowssaid(true);
      setshowssaname(false);
    } else if (role_Id == "3") {
      setshowzonename(true);
      setshowssaname(true);
      setshowzoneid(false);
      setshowcirclename(true);
      setshowcircleid(false);
      setshowssaid(false);
    } else if (role_Id == "6" || role_Id == "4" || role_Id == "5") {
      setshowzonename(false);
      setshowzoneid(true);
      setshowcirclename(false);
      setshowcircleid(true);
      setshowssaid(true);
      setshowssaname(false);
    }
  }, [role_Id, dbUrl]);

  useEffect(() => {
    if (role_Id == "1") {
      fetch(`${dbUrl}/masterdata-db-api/zonebasedcircles?zoneId=${ZoneId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      })
        .then((response) => response.json())
        .then((data) => {
          console.log("Success:", data.data);
          setregion(data.data);
        })
        .catch((error) => {
          console.error("Error:", error);
        });
    }
  }, [role_Id, ZoneId, dbUrl]);

  useEffect(() => {
    if (role_Id == "6" || role_Id == "4") {
      fetch(dbUrl + "/masterdata-db-api/zones")
        .then((response) => response.json())
        .then((data) => {
          console.log("zones" + JSON.stringify(data.data));
          setzones(data.data);
        })
        .catch((err) => {
          console.log(err.message);
        });
    } else if (role_Id == "2") {
      fetch(dbUrl + `/masterdata-db-api/ssas?circleId=${CircleId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      })
        .then((response) => response.json())
        .then((data) => {
          console.log("Success:", data);
          setcity(data.data);
        })
        .catch((error) => {
          console.error("Error:", error);
        });
    }
  }, [role_Id, dbUrl]);

  const [formdata, setformData] = useState({
    zone_id: localStorage.getItem("zoneId") || "",
    circleId: "",
    ssaId: "",
    reportType: "",
    requestType: "",
    msisdn: "",
    fromDate: "",
    toDate: "",
    epinName: "",
  });

  const handle1 = () => {
    window.location.reload("");
  };

  const changeHandler = (e) => {
    if (e.target.value === "") {
      // User de-selected zone — clear all list and reset dependent fields
      setformData({
        ...formdata,
        [e.target.name]: "",
        circleId: "",
        ssaId: "",
        reportType: "",
        requestType: "",
        msisdn: "",
        fromDate: "",
        toDate: "",
      });
      setregion([]);
      setcity([]);
      setSelectedCircleName("");
      setSelectedSsaName("");
    } else {
      const zone_id = e.target.value;
      setformData({
        ...formdata,
        [e.target.name]: e.target.value,
        circleId: "",
        ssaId: "",
        reportType: "",
        requestType: "",
        msisdn: "",
      });
      setSelectedCircleName("");
      setSelectedSsaName("");
      setcity([]);

      fetch(`${dbUrl}/masterdata-db-api/zonebasedcircles?zoneId=${zone_id}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      })
        .then((response) => response.json())
        .then((data) => {
          setregion(data.data);
        })
        .catch((error) => {
          console.error("Error:", error);
        });
    }
  };

  const changeCity = (e) => {
    const value = e.target.value;

    if (value === "ALL") {
      setformData({
        ...formdata,
        [e.target.name]: "ALL",
        ssaId: "",
        reportType: "",
        requestType: "",
        msisdn: "",
      });
      setcity([]);
      setSelectedCircleName("ALL");
      setSelectedSsaName("");
      return;
    }

    if (value === "") {
      setSelectedCircleName("");
      setSelectedSsaName("");
      setcity([]);
      setformData({
        ...formdata,
        [e.target.name]: "",
        ssaId: "",
        reportType: "",
        requestType: "",
        msisdn: "",
        fromDate: "",
        toDate: "",
      });
    } else {
      const selectedIndex = e.target.selectedIndex;
      const selectedOption = e.target.options[selectedIndex];
      const circleNameText =
        selectedOption.textContent || selectedOption.innerText;

      setSelectedCircleName(circleNameText);
      setSelectedSsaName("");
      setformData({
        ...formdata,
        [e.target.name]: value,
        ssaId: "",
        reportType: "",
        requestType: "",
        msisdn: "",
      });

      fetch(dbUrl + `/masterdata-db-api/ssas?circleId=${value}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      })
        .then((response) => response.json())
        .then((data) => {
          setcity(data.data);
        })
        .catch((error) => {
          console.error("Error:", error);
        });
    }
  };

  const setCity = (e) => {
    const value = e.target.value;

    if (value === "ALL") {
      setformData({
        ...formdata,
        [e.target.name]: "ALL",
        reportType: "",
        requestType: "",
        msisdn: "",
      });
      setSelectedSsaName("ALL");
      return;
    }

    if (value === "") {
      setSelectedSsaName("");
      setformData({
        ...formdata,
        [e.target.name]: "",
        reportType: "",
        requestType: "",
        msisdn: "",
        fromDate: "",
        toDate: "",
      });
    } else {
      const selectedIndex = e.target.selectedIndex;
      const selectedOption = e.target.options[selectedIndex];
      const ssaName = selectedOption.textContent || selectedOption.innerText;

      setSelectedSsaName(ssaName);
      setformData({
        ...formdata,
        [e.target.name]: value,
        reportType: "",
        requestType: "",
        msisdn: "",
      });
    }
  };

  const setmssidn = (e) => {
    const input = e.target.value;
    const cleanedValue = input.replace(/\D/g, "");
    const limitedValue = cleanedValue.slice(0, 10);
    setformData({ ...formdata, [e.target.name]: limitedValue });
  };

  const setwalletype1 = (e) => {
    setformData({ ...formdata, [e.target.name]: e.target.value });
    console.log("report_type" + formdata);
  };

  const Handlerequest = (e) => {
    setformData({ ...formdata, [e.target.name]: e.target.value });
    console.log("request_type: " + JSON.stringify(formdata));

    if (e.target.value == "alldealers") {
      setshowmsisdn(false);
    } else if (e.target.value == "onedealer") {
      setshowmsisdn(true);
    }
  };

  const {
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
  });

  const [loading, setLoading] = useState(false);
  const today = new Date();
  const todayStr = today.toISOString().split("T")[0];

  const handleDateChange = (event) => {
    const { name, value } = event.target;
    setformData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const formatDateToYYYYMMDD = (dateString) => {
    if (!dateString) return "";

    if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
      return dateString;
    }

    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const getZoneNameFromId = (zoneId) => {
    if (!zoneId || !zones || zones.length === 0) return "";
    const zone = zones.find((z) => z.zoneId === parseInt(zoneId));
    return zone ? zone.zoneName : "";
  };

  const downloadCsv = () => {
    setShowPopup(false);

    let finalUrl = downloadUrl;
    if (downloadUrl && !downloadUrl.startsWith("http")) {
      finalUrl = routerUrl + downloadUrl;
    }

    // Determine report name based on selected report type
    let reportDisplayName = "";
    if (formdata.reportType === "Summary") {
      reportDisplayName = "EpinReport_Summary";
    } else if (formdata.reportType === "Detailed") {
      reportDisplayName = "EpinReport_Detailed";
    } else {
      reportDisplayName = "EpinReport";
    }

    // Format dates for display (YYYY-MM-DD)
    const fromDateDisplay = formdata.fromDate ? formdata.fromDate : "";
    const toDateDisplay = formdata.toDate ? formdata.toDate : "";

    // Create filename with report name and date range
    const fileName = `${reportDisplayName}_${fromDateDisplay}_to_${toDateDisplay}`;

    window.open(finalUrl, fileName);

    setShowTable1(false);
    setMessage("");

    setformData({
      zone_id: "",
      circleId: "",
      ssaId: "",
      reportType: "",
      requestType: "",
      msisdn: "",
      fromDate: "",
      toDate: "",
      epinName: "",
    });

    setSelectedCircleName("");
    setSelectedSsaName("");
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    const fromDateFormatted = formatDateToYYYYMMDD(formdata.fromDate);
    const toDateFormatted = formatDateToYYYYMMDD(formdata.toDate);
    const isDetailedReport = formdata.reportType === "Detailed";

    // ========== DETAILED REPORT ==========
    let zoneNameToSend = "";
    let circleNameToSend = "";
    let SsaNameToSend = "";
    // ✅ Helper function
    const getCircleName = (circleId) => {
      if (!circleId) return "";
      if (circleId === "ALL") return "ALL";

      const circle = region.find((c) => c.circleId.toString() === circleId);
      return circle ? circle.circleName : "";
    };

    // ✅ Set zone & circle based on role
    if (role_Id == "1") {
      zoneNameToSend = zonename;
      circleNameToSend = getCircleName(formdata.circleId);
      if (formdata.ssaId) {
        const selectedSsa = city.find(
          (c) => c.ssaId === parseInt(formdata.ssaId),
        );
        SsaNameToSend =
          formdata.ssaId === "ALL"
            ? "ALL"
            : selectedSsa
              ? selectedSsa.ssaName
              : "";
      }
    } else if (role_Id == "2") {
      zoneNameToSend = zonename;
      circleNameToSend = circleName; // already available
      if (formdata.ssaId) {
        const selectedSsa = city.find(
          (c) => c.ssaId === parseInt(formdata.ssaId),
        );
        SsaNameToSend =
          formdata.ssaId === "ALL"
            ? "ALL"
            : selectedSsa
              ? selectedSsa.ssaName
              : "";
      }
    } else if (role_Id == "3") {
      zoneNameToSend = zonename;
      circleNameToSend = circleName;
      SsaNameToSend = ssaname;
    } else if (role_Id == "4" || role_Id == "5" || role_Id == "6") {
      zoneNameToSend = getZoneNameFromId(formdata.zone_id);
      circleNameToSend = getCircleName(formdata.circleId);
      if (formdata.ssaId) {
        const selectedSsa = city.find(
          (c) => c.ssaId === parseInt(formdata.ssaId),
        );
        SsaNameToSend =
          formdata.ssaId === "ALL"
            ? "ALL"
            : selectedSsa
              ? selectedSsa.ssaName
              : "";
      }
    }

    // ✅ Fallback safety
    if (!circleNameToSend && selectedCircleName) {
      circleNameToSend = selectedCircleName;
    }

    // ✅ Format zone
    const formattedZoneName = zoneNameToSend
      ? zoneNameToSend.replace(/\s+/g, "_").toUpperCase()
      : "DEFAULT";
    let requestBody;
    let endurl;
    if (formdata.ssaId || formdata.epinName || formdata.msisdn) {
      requestBody = {
        reportType: `epin`,
        fromDate: fromDateFormatted,
        toDate: toDateFormatted,
        zone: formattedZoneName,
        circle: circleNameToSend,
        ssa: SsaNameToSend ? SsaNameToSend : null,
        viewType: formdata.reportType,
        msisdn: formdata.msisdn || null,
        epinName: formdata.epinName,
      };
      endurl = "http://10.44.24.27:8080/reports/export";
    } else {
      requestBody = {
        path: `EPIN_REPORT/${formattedZoneName}`,
        fromDate: fromDateFormatted,
        toDate: toDateFormatted,
        circleName: circleNameToSend,
      };
      endurl =
        "https://reportsgui.pyrogroup.com/ctopup-reporting-api/ctopup-api-reports/exportcombinedzip";
    }
    console.log("Detailed Report Request Body:", requestBody);

    try {
      const response = await fetch(`${endurl}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });

      const responseData = await response.json();

      if (!response.ok) {
        throw new Error(responseData.message || `Error: ${response.status}`);
      }

      if (responseData.status === 200 && responseData?.data?.downloadUrl) {
        setDownloadUrl(responseData.data.downloadUrl);
        setShowTable1(true);
        setMessage(responseData.message || "");
      } else {
        throw new Error(responseData.message || "Failed to generate report");
      }
    } catch (err) {
      console.error("Error:", err);
      setMessage(err.message || "An error occurred");
      setShowPopup(true);
    } finally {
      setLoading(false);
    }

    //
  };

  const handleCancel = () => {
    window.location.reload("");
  };

  const [show, setShow] = useState(true);

  // const today = new Date();
const maxFromDate = formdata.fromDate
  ? new Date(new Date(formdata.fromDate).setMonth(new Date(formdata.fromDate).getMonth() + 3))
  : today;

const finalMaxDate =
  maxFromDate > today ? today : maxFromDate;




  return (
    <div
      className={show ? "" : null}
      style={{ marginTop: "100px", marginLeft: "210px" }}
    >
      <div className="slide-toggle" onClick={() => setShow(!show)}>
        <Sidebar />
        <div className="row d-flex justify-content-center">
          <div className="col-lg-12 form-box form_box_cust border rounded shadow-sm p-4">
            <h4 className="rep-name text-center mb-4">Epin Report</h4>
            <div class="form-box form_box_cust">
              <div class="form-section">
                <form onSubmit={submitHandler} id="myForm">
                  <div className="row mb-3">
                    <div className="col-lg-4">
                      {showzoneid && (
                        <div class="form-group">
                          <label for="Date" className="lable-cus">
                            Select Zone
                          </label>
                          <span style={{ color: "#fc692a" }}> *</span>
                          <select
                            required
                            className="form-select"
                            name="zone_id"
                            value={formdata.zone_id}
                              disabled={showPopup || showTable1} 
                            onChange={changeHandler}
                          >
                            <option value=""> -- Select -- </option>
                            {zones.map((zone) => (
                              <option key={zone.id} value={zone.zoneId}>
                                {zone.zoneName}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                      {showzonename && (
                        <div className="form-group">
                          <label htmlFor="zone" className="label-cus">
                            Select Zone
                          </label>
                          <span style={{ color: "#fc692a" }}> *</span>
                          <div className="form-group">
                            <input
                              type="text"
                              className="form-control"
                              name="zone"
                              id="zone"
                              value={zonename}
                              disabled={true}
                              placeholder="Zone"
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="col-lg-4">
                      {showcircleid && (
                        <div class="form-group">
                          <label for="Date" className="lable-cus">
                            Select Circle
                          </label>
                          <span style={{ color: "#fc692a" }}> *</span>
                          <select
                            className="form-select"
                            required
                            value={formdata.circleId}
                            name="circleId"
                              disabled={showPopup || showTable1} 
                            onChange={changeCity}
                          >
                            <option value=""> -- Select -- </option>
                            {region.length > 0 && (
                              <option value="ALL">All</option>
                            )}
                            {region.map((regiondata) => (
                              <option
                                key={regiondata.id}
                                value={regiondata.circleId}
                              >
                                {regiondata.circleName}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                      {showcirclename && (
                        <div class="form-group">
                          <label for="Date" className="lable-cus">
                            Select Circle
                          </label>
                          <span style={{ color: "#fc692a" }}> *</span>
                          <input
                            type="text"
                            class="form-control"
                            value={circleName}
                            disabled={true}

                            name="circleName"
                            placeholder="Circle"
                          />
                        </div>
                      )}
                    </div>

                    <div className="col-lg-4">
                      {showssaid && (
                        <div class="form-group">
                          <label for="Date" className="lable-cus">
                            Select SSA
                          </label>
                          <select
                            class="form-select"
                            value={formdata.ssaId}
                            name="ssaId"
                              disabled={showPopup || showTable1} 
                            onChange={setCity}
                          >
                            <option value=""> -- Select -- </option>
                            {city?.length > 0 ? (
                              <>
                                <option value="ALL">All</option>
                                {city.map((cityes) => (
                                  <option key={cityes.id} value={cityes.ssaId}>
                                    {cityes.ssaName}
                                  </option>
                                ))}
                              </>
                            ) : (
                              <option disabled>No cities available</option>
                            )}
                          </select>
                        </div>
                      )}
                      {showssaname && (
                        <div class="form-group">
                          <label for="Date" className="lable-cus">
                            Select SSA
                          </label>
                          <input
                            type="text"
                            class="form-control"
                            value={ssaname}
                            disabled={true}
                              disabled={showPopup || showTable1} 
                            name="ssaName"
                            placeholder="Ssa"
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-lg-4">
                      <label htmlFor="Choose Dealer" className="lable-cus">
                        Report Type
                      </label>
                      <span style={{ color: "#fc692a" }}> *</span>
                      <select
                        className="form-select"
                        name="reportType"
                          disabled={showPopup || showTable1} 
                        value={formdata.reportType}
                        onChange={setwalletype1}
                        required
                      >
                        <option value="">Choose Report Type</option>
                        <option value="Summary">Summary</option>
                        <option value="Detailed">Detailed</option>
                      </select>
                    </div>

                    <div className="col-lg-4">
                      <label htmlFor="Choose Dealer" className="lable-cus">
                        Request Type
                      </label>
                      <select
                        className="form-select"
                        name="requestType"
                          disabled={showPopup || showTable1} 
                        value={formdata.requestType}
                        onChange={Handlerequest}
                      >
                        <option value=""> -- Select (Optional) -- </option>
                        <option value="alldealers">All Dealers</option>
                        <option value="onedealer">One Dealer</option>
                      </select>
                    </div>

                    <div className="col-lg-4">
                      <label htmlFor="Choose Dealer" className="lable-cus">
                        EpinVendor Type
                      </label>
                      <select
                        className="form-select"
                        name="epinName"
                          disabled={showPopup || showTable1} 
                        value={formdata.epinName}
                        onChange={setwalletype1}
                      >
                        <option value=""> -- Select (Optional) -- </option>
                        <option value="All">All</option>
                        <option value="Mobikwik">
                          ONE MOBIKWIK SYSTEMSPVT LTD
                        </option>
                        <option value="Phonepay">PHONEPAY</option>
                        <option value="Euronet">
                          Euronet Services India Pvt Ltd
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="row">
                    {formdata.requestType === "onedealer" && (
                      <div className="col-lg-4 mt-2">
                        <div className="form-group">
                          <label className="lable-cus">Msisdn</label>
                          <span style={{ color: "#fc692a" }}> *</span>
                          <input
                            id="msisdn"
                            type="text"
                            className="form-control"
                            value={formdata.msisdn}
                            onChange={setmssidn}
                            name="msisdn"
                              disabled={showPopup || showTable1} 
                            placeholder="Msisdn"
                            required={formdata.requestType === "onedealer"}
                          />
                        </div>
                      </div>
                    )}

                    <div className="col-lg-4 mt-2">
                      <label htmlFor="startdate" className="lable-cus">
                        From-Date
                      </label>
                      <span style={{ color: "#fc692a" }}> *</span>
                      <input
                        type="date"
                        name="fromDate"
                          disabled={showPopup || showTable1} 
                        className="form-control"
                        value={formdata.fromDate}
                        onChange={handleDateChange}
                        required
                        max={todayStr}
                      />
                    </div>

                    <div className="col-lg-4 mt-2">
                      <label htmlFor="enddate" className="lable-cus">
                        To-Date
                      </label>
                      <span style={{ color: "#fc692a" }}> *</span>
                      <input
                        type="date"
                        name="toDate"
                        className="form-control"
                        value={formdata.toDate}
                          disabled={showPopup || showTable1} 
                        min={formdata.fromDate}
                        required
                        onChange={handleDateChange}
                        max={finalMaxDate.toISOString().split("T")[0]}
                      />
                    </div>
                  </div>

                  {!showTable1 && (
                    <div className="row m-1">
                      <div className="col mt-3" style={{ marginLeft: "-15px" }}>
                        <button
                          className="border-0 rounded px-2 py-1 text-white m-1"
                          style={{
                            backgroundColor: "#fc692a",
                            fontSize: "0.9rem",
                          }}
                          type="submit"
                          disabled={showPopup || loading}
                        >
                          Submit
                        </button>
                        <button
                          className="border-0 rounded px-2 py-1 text-white m-1"
                          style={{
                            fontSize: "0.9rem",
                            marginLeft: "-20px",
                            backgroundColor: "#fc692a",
                          }}
                          type="button"
                          onClick={handle1}
                          disabled={showPopup || loading}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  {showTable1 && (
                    <div className="sales-export mb-3 mt-3">
                      <div className="row justify-content-md-start justify-content-center">
                        <div className="col-auto text-md-start text-center">
                          <button
                            className="btn btn-success border-0 rounded px-2 py-1 text-white m-1 mt-3 me-2 mb-3 responsive-button"
                            style={{ fontSize: "0.9rem" }}
                            type="button"
                            onClick={downloadCsv}
                          >
                            Download Report
                          </button>
                          <button
                            className="btn btn-success border-0 rounded px-2 py-1 text-white m-1 ms-2"
                            style={{ fontSize: "0.9rem" }}
                            type="button"
                            onClick={handleCancel}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </form>

                {loading && (
                  <div className="loading-overlay">
                    <div className="loading-popup">
                      <span
                        className="spinner-border spinner-border-sm"
                        role="status"
                        aria-hidden="true"
                      ></span>
                      <span>Please wait, downloading report..</span>
                    </div>
                  </div>
                )}

                {showPopup && (
                  <div
                    className="popup mt-5"
                    style={{ width: "370px", marginLeft: "-90px" }}
                  >
                    <div
                      className="popup-content d-flex justify-content-center align-items-center"
                      style={{
                        boxShadow: "10px 40px 10px rgba(0, 0, 0, 0.1)",
                        border: "1px solid #fc692a",
                      }}
                    >
                      <p>{message}</p>
                      <button
                        className="border-0 rounded text-white m-3"
                        onClick={handleOkPopup}
                      >
                        OK
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EpinReport;
