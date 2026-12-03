import React from 'react';
import '../App.css';
import Sidebar from '../components/sidebar/Sidebar';


function FailureTransactionDescription() {

      const today = new Date().toISOString().split("T")[0]; // today
const lastMonth = new Date();
lastMonth.setMonth(lastMonth.getMonth() - 1);
const oneMonthAgo = lastMonth.toISOString().split("T")[0];
    return (
        <div className='slide-toggle'>
          
            <div className="row d-flex justify-content-center"  style={{  marginTop: "100px", marginLeft: "210px"}}>
                <div className='col-lg-12 form-box form_box_cust border rounded shadow-sm p-4'>
                    <h4 className="rep-name text-center mb-4">Failure Transaction Report</h4>
                    <div className="form-box form_box_cust">
                        <div className="form-section">
                            <form id="myForm">
                                <div className='row'>

                                <div className='col-lg-4'>
<label htmlFor="mobileNumber" className="lable-cus">Source Msisdn</label>
                                        <input 
                                            type="text" 
                                            id="mobileNumber"
                                            placeholder='Enter Source Msisdn'
                                            className="form-control"
                                        />
</div>
                                    <div className='col-lg-4'>
                                
                                        <label htmlFor="mobileNumber" className="lable-cus">Destination Msisdn</label>
                                        <input 
                                            type="text" 
                                            id="mobileNumber"
                                            placeholder='Enter Destination Msisdn'
                                            className="form-control"
                                        />
                                    </div>

                              
                                    <div className='col-lg-4'>

<label for="Date" className="lable-cus">Circle</label>
              <select class="form-select"  name="selecttype" >
              <option value="">--Select Circle --</option>
           
              </select>
</div>
                                
                                   
                                </div>
<div className='row mt-3'>
<div className='col-lg-4 mt-2'>


<label htmlFor="enddate" className="lable-cus">Amount</label>
                                        <input 
                                            type="text" 
                                            name="enddate"
                                            id="enddate"
                                            className="form-control" 
                                            placeholder='Enter Amount'
                                        />   
                                    </div>
<div className='col-lg-4 mt-2'>
  <label htmlFor="startdate" className="lable-cus">From-Date</label>
  <input
    // disabled={showPopup}
    type="date"
    name="fromDate"
    className="form-control"
    // value={formdata.fromDate}
    // onChange={handleChange}
        max={new Date().toISOString().split("T")[0]}
  />
</div>

<div className='col-lg-4 mt-2'>
  <label htmlFor="enddate" className="lable-cus">To-Date</label>
  <input
    // disabled={showPopup}
    type="date"
    name="toDate"
    className="form-control"
    // value={formdata.toDate}
    // onChange={handleChange}
        max={new Date().toISOString().split("T")[0]}
  />
</div>

                             
</div>
                                                            <center>
                                    <button type="submit" name='submit' className="btn btn-primary login-bnt mt-3">Submit</button>
                                </center>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default FailureTransactionDescription;