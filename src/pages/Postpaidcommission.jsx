import React from 'react';
import '../App.css';
import Sidebar from '../components/sidebar/Sidebar';
const handleclick = () => {
    window.location.reload();
}

function Postpaidcommission() {
    return (
        <div className='slide-toggle'>
      
            <div className="row d-flex justify-content-center" style={{  marginTop: "100px", marginLeft: "210px"}}>
                <div className='col-lg-12 form-box form_box_cust border rounded shadow-sm p-4'>
                    <h4 className="rep-name text-center mb-4">Postpaid Commission</h4>
                    <div className="form-box form_box_cust">
                        <div className="form-section">
                            <form id="myForm">
                                <div className='row'>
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

<label for="Date" className="lable-cus">Request Type</label>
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
<div className='row'>
<div className='col-lg-4'>
                                        <label htmlFor="enddate" className="lable-cus mt-3">To-Date</label>
                                        <input 
                                            type="date" 
                                            name="enddate"
                                            id="enddate"
                                            className="form-control" 
                                            max={new Date().toISOString().split('T')[0]} // Set max date to today
                                        /> 
                                                  
                                  
                      
                                    </div>
<div>
      <button type="submit" name='submit' style={{marginLeft:"300px",marginTop:"-60px"}} className="btn btn-primary">Submit</button>
            <button type="submit" name='submit' style={{marginLeft:"300px",marginTop:"-60px"}} onClick={handleclick} className="btn btn-primary mx-4">Cancel</button>
</div>
</div>
                                           
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Postpaidcommission;