import React from 'react';
import '../App.css';
import Sidebar from '../components/sidebar/Sidebar';

function ReversalReport() {
    return (
        <div className='slide-toggle'>
          
            <div className="row d-flex justify-content-center"  style={{marginTop:"110px",marginLeft:"240px"}}>
                <div className='col-lg-12 form-box form_box_cust border rounded shadow-sm p-4'>
                    <h4 className="rep-name text-center mb-4">Reversal Report</h4>
                    <div className="form-box form_box_cust">
                        <div className="form-section">
                            <form id="myForm">
                                <div className='row mt-3'>
                                    <div className='col-lg-4'>
                                        <label htmlFor="mobileNumber" className="lable-cus">Destination Msisdn</label>
                                        <input 
                                            type="text" 
                                            id="mobileNumber"
                                            placeholder='Enter Destination Msisdn'
                                            className="form-control"
                                        />
                                    </div>


<div className='col-lg-4 '>

<label  className="lable-cus">Amount</label>
                                        <input 
                                            type="text" 
                                            name="startdate"
                                            id="startdate"
                                            className="form-control" 
                                           placeholder='Enter Amount'
                                        />

</div>
<div className='col-lg-4'>
<label htmlFor="mobileNumber" className="lable-cus">Transcation Id</label>
                                        <input 
                                            type="text" 
                                            id="mobileNumber"
                                            placeholder='Enter Transcation Id'
                                            className="form-control"
                                        />  
</div>
<div className='row'>
                                    <div className='col-lg-4  mt-3 ms-1'>
                                        <label htmlFor="startdate" className="lable-cus">From-Date</label>
                                        <input 
                                            type="date" 
                                            name="startdate"
                                            id="startdate"
                                            className="form-control" 
                                            max={new Date().toISOString().split('T')[0]} // Set max date to today
                                        />
                                    </div>
                                   
<div className='col-lg-4 mt-3 ms-2'>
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



                                    </div>
                                                            <center>
                                    <button type="submit" name='submit' className="btn btn-primary login-bnt mt-4">Submit</button>
                                </center>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ReversalReport;