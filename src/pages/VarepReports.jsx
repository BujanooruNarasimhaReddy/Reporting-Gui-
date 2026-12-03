import React from 'react';
import '../App.css';
import Sidebar from '../components/sidebar/Sidebar';

function VarepReports() {
    return (
        <div className='slide-toggle'>
      
            <div className="row d-flex justify-content-center"style={{  marginTop: "100px", marginLeft: "210px"}}>
                <div className='col-lg-12 form-box form_box_cust border rounded shadow-sm p-4'>
                    <h4 className="rep-name text-center mb-4">Varep Reports</h4>
                    <div className="form-box form_box_cust">
                        <div className="form-section">
                            <form id="myForm">
                                <div className='row'>
                                    <div className='col-lg-4'>
                                        <label htmlFor="mobileNumber" className="lable-cus">Mobile Number</label>
                                        <input 
                                            type="text" 
                                            id="mobileNumber"
                                            placeholder='Enter Mobile Number'
                                            className="form-control"
                                        />
                                    </div>

                                    <div className='col-lg-4'>

<label for="Date" className="lable-cus">Report Type</label>
              <select class="form-select"  name="selecttype" >
              <option value="">--Select --</option>
              <option value="1">Summary</option>
              <option value="2">Detailed</option>
              </select>
</div>
                                    <div className='col-lg-4'>
                                        <label htmlFor="startdate" className="lable-cus">From-Date</label>
                                        <input 
                                            type="date" 
                                            name="startdate"
                                            id="startdate"
                                            className="form-control" 
                                            max={new Date().toISOString().split('T')[0]} // Set max date to today
                                        />
                                    </div>
                                   
                                </div>
<div className='row mt-3'>
<div className='col-lg-4'>
                                        <label htmlFor="enddate" className="lable-cus">To-Date</label>
                                        <input 
                                            type="date" 
                                            name="enddate"
                                            id="enddate"
                                            className="form-control" 
                                            max={new Date().toISOString().split('T')[0]} // Set max date to today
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

export default VarepReports;