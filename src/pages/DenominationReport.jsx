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

function DenominationReport() {
  return (
    <div>
      <div className='slide-toggle' >


        <div className="row d-flex justify-content-center" style={{ marginTop: "110px", marginLeft: "240px" }}>
          <div className='col-lg-12 form-box form_box_cust border rounded shadow-sm p-4'>
            <h4 className="rep-name text-center mb-4">Denomination Report </h4>
            <div class="form-box form_box_cust">
              <div class="form-section">
                <form id="myForm">




                  <div className='row'>
                    <div className='col-lg-4'>
                      <div class="form-group ">
                        <label for="zone" className="lable-cus">Zone</label>
                        <input type="name" class="form-control"

                          name='zone' placeholder="zone" />
                      </div>
                    </div>
                    <div className='col-lg-4'>
                      <div class="form-group">
                        <label for="Date" className="lable-cus">Select Circle</label>
                        <select className="form-select" name="circle_id" >
                          <option value=""> -- Select -- </option>
                          {/* {region.map((regiondata) => (
    <option key={regiondata.id} value={regiondata.circleId}>
      {regiondata.circleName}
    </option>
  ))} */}
                        </select>
                      </div>
                    </div>
                    <div className='col-lg-4'>
                      <div class="form-group mb-2">
                        <label for="Date" className="lable-cus">Select SSA</label>
                        <select class="form-select" name="ssa_id" >
                          <option value=""> -- Select -- </option>
                          {/* {city.map((cityes) => <option  key={cityes.id} value={cityes.ssaId} >{cityes.ssaName}</option>)} */}
                        </select>
                      </div>
                    </div>
                  </div>



                  <div className='row'>
                    <div className='col-lg-4'>

                      <div class="form-group ">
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
                      <div class="form-group">
                        <label htmlFor="enddate" className="lable-cus">To-Date</label>
                        <input
                          type="date"
                          name="enddate"

                          className="form-control"
                          max={new Date().toISOString().split('T')[0]} // Set max date to today
                        />
                      </div>
                    </div>
                    <div className='col-lg-4'>
                      <div class="form-group mb-2">
                        <label for="Date" className="lable-cus">Denomination</label>
                        <select class="form-select" name="ssa_id" >
                          <option value=""> --Select-- </option>
                          <option value=""> 10 </option>
                          <option value=""> 20 </option>
                          {/* {city.map((cityes) => <option  key={cityes.id} value={cityes.ssaId} >{cityes.ssaName}</option>)} */}
                        </select>
                      </div>
                    </div>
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

export default DenominationReport;
