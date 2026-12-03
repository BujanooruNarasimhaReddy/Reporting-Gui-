import React from "react";
import Barchart from "../Dashboard/BarChart";
import ApexColumnChart from "./ApexColumChart";
import Chart from "react-apexcharts";
import ApexColumnChartFrc from "./ApexColumnChartFrc";
import { PieChart } from "recharts";
import Piecharts from './Piecharts';
import DenominationWise from './Denomination';
import Frc from './Frc';
import Stockallocationreport from './Stockallocationreport';

const Dashboard = () => {
  return (
 <div className="ms-5" style={{ padding: "20px" }}>

<h1 className="mt-5 mb-0">DashBoard For Reports</h1>
      <div className="row mb-2">
        <div className="col-6 align-items-center">     
          {/* <ApexColumnChart /> */}
          {/* <Piecharts/> */}
        </div>

         <div className="col-6 align-items-center">     
          {/* <ApexColumnChart /> */}
          {/* <DenominationWise/> */}
        </div>
         
        
      </div>

        <div className="row ">
      
    <div className="col-12 align-items-center">
               
          
          
    <Piecharts/>
        </div>
      </div>
          <div className="row ">
      
    <div className="col-6 align-items-center">
               
          
          
    <DenominationWise/>
        </div>
          <div className="col-6 align-items-center">
               
          
          
   < Frc/>
        </div>
      </div>

      <div className="row ">
      
    <div className="col-12 align-items-center">
               
          
          
    <Stockallocationreport/>
        </div>
      </div>
       <div className="row ">
      
    <div className="col-12 align-items-center">
               
          {/* < Frc/> */}
    
        </div>
      </div>

      <div className="row ">
      
    <div className="col-12 align-items-center">
               
          <ApexColumnChartFrc />
    
        </div>
      </div>
    </div>

  );
};

export default Dashboard;



