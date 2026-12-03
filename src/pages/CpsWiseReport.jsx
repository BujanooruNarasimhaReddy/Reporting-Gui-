import React, { useEffect, useRef, useState } from 'react';
import '../App.css';
import { baseurl, baseurl3, baseurl33 } from '../components/Baseurl';

import format from 'date-fns/format';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';
import { DateRangePicker } from 'react-date-range';
import { useForm } from 'react-hook-form';
import Sidebar from '../components/sidebar/Sidebar';
import MaterialTable from "material-table";
import { ThemeProvider, createTheme } from '@mui/material';

function CpsWiseReport() {
    return (
        <div style={{marginTop:"90px"}}>
    <div className='slide-toggle' >
  
  <Sidebar />
  <div className="row d-flex justify-content-center">
    <div className='col-lg-8'>
      <h4 className="rep-name">Cps Wise Report</h4>
      <div class="form-box form_box_cust">
        <div class="form-section">
          <form  id="myForm">
            

 <div className='row'>
          <div className='col'>
         <label htmlFor="startdate" className="lable-cus">Mobile Number</label>
<input 
  type="text" 
 placeholder='Enter Mobile Number'
  className="form-control" 
  max={new Date().toISOString().split('T')[0]} // Set max date to today
/>

</div>

            <div className='col-lg-4'>

            <label for="Date" className="lable-cus">Request Type</label>
                          <select class="form-select"  name="selecttype" >
                            <option value=""> -- Select    -- </option>
                           
                            <option value="1">Summary</option>
                            <option value="2">Detailed</option>
                          </select>


</div>
<div className='col-lg-4'>
<label htmlFor="startdate" className="lable-cus">From-Date</label>
<input 
  type="date" 
  name="startdate"
  className="form-control" 
  max={new Date().toISOString().split('T')[0]} // Set max date to today
/>

</div>
</div>
<div className='col-lg-4'>
<label htmlFor="enddate" className="lable-cus">To-Date</label>
<input 
  type="date" 
  name="enddate"

  className="form-control" 
  max={new Date().toISOString().split('T')[0]} // Set max date to today
/>   

            </div>
        
            <div className='col-lg-4'>
              <div class="form-group">
               
              </div>
            </div>
            <center><button type="submit" name='submit' className="btn btn-primary login-bnt mt-3" o>Submit</button></center>
          </form>
        </div>
      </div>

    </div>


  
  </div>
</div>
        </div>
    );
}

export default CpsWiseReport;
