import react, { useEffect, useState, submit } from "react";
import '../App.css'
import { baseurlotp } from '../components/Baseurl';
import Sidebar from '../components/sidebar/Sidebar';

const UserCheck = () => {
  let GuiUsername = sessionStorage.getItem('uname');
  console.log(GuiUsername);
  const [message, setmessage] = useState("");
  const [showmessage, setShowmessage] = useState(false);
  const [formdata, setformData] = useState({
    username: "",
    status: "",

  });
  const Check = async (e) => {
    e.preventDefault(); 

    try {
      const response = await fetch(`${baseurlotp}/ctopup-reports-api/userStatusCheck?username=${formdata.username}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });


      const jsonResponse = await response.json();

    
      console.log(jsonResponse.message);
      if (response.status === 200) {
        setmessage(jsonResponse.message);
        setShowmessage(true);
      } else {
        setShowmessage(false);
      }
    } catch (error) {
      console.error("Error during fetch:", error);
    }
  };

  const changeHandler = (e) => {
    setformData({ ...formdata, [e.target.name]: e.target.value });
    setShowmessage(false);
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    const regbodydata = {
      username: formdata.username,
      status: formdata.status,

    };
    console.log(regbodydata);
    const senddatatoregapi = await fetch(
      `${baseurlotp}/ctopup-reports-api/userStatusChange?guiUsername=${GuiUsername}&status=${formdata.status}&modifyUsername=${formdata.username}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const regresposne = await senddatatoregapi.json();
    console.log(regresposne);
    if (regresposne.status == 200) {
      alert(regresposne.message);
      window.location.href = 'UserCheck';
    } else {
      alert(regresposne.error);
    }
  };
  return (
    <>
   <div className="container py-5" style={{marginTop:"50px"}}>
  <div className="row justify-content-center">
    <div className="col-lg-6">
      <div className="card">
        <div className="card-body">
          <h5 className="card-title rep-name text-center">User Status Change</h5>
          <form autoComplete="off" onSubmit={submitHandler}>
            <div className="row mb-3">
              <div className="col-md-6">
                <label htmlFor="username" className="form-label">Username</label>
                <input
                  type="text"
                  className="form-control"
                  name="username"
                  value={formdata.username}
                  placeholder="User Name"
                  onChange={changeHandler}
                  required
                />
                {showmessage && (
                  <div className="mt-2">
                    {/* <p>
                      <span className="App-link">{formdata.username}</span>
                      <span className="mx-2">:- Username is required</span>
                      <span className="ms-2 App-link">{message}</span>
                    </p> */}
                  </div>
                )}
              </div>

              <div className="col-md-6">
                <label htmlFor="status" className="form-label">Status</label>
                <select
                  className="form-select"
                  name="status"
                  value={formdata.status}
                  onChange={changeHandler}
                  required
                >
                  <option value="">Select</option>
                  <option value="1">Active</option>
                  <option value="2">Inactive</option>
                </select>
              </div>
            </div>

            <div className="row mb-3">
              <div className="col">
                <button
                  type="button"
                  onClick={Check}
                  className="btn btn-secondary me-3"
                >
                  Status Check
                </button>

                <button
                  type="submit"
                  className="btn btn-primary"
                >
                  Status Change
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</div>

    </>
  );
}
export default UserCheck;