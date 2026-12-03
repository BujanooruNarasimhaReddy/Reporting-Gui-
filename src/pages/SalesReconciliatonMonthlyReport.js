import React, { useEffect, useRef, useState } from 'react';                 
import '../App.css'
import { baseurlotp } from '../components/Baseurl';
//import { exportcsvurl } from '../components/baseurlotp';
import format from 'date-fns/format'
import { useForm } from 'react-hook-form';
import Sidebar from '../components/sidebar/Sidebar';
import MaterialTable from "material-table";
import { ThemeProvider, createTheme } from '@mui/material';

function SalesReconciliationMonthlyReport() {
    const defaultMaterialTheme = createTheme();
    const [zones, setzones] = useState([]);
    const [region, setregion] = useState([]);
    const [city, setcity] = useState([]);
    const [selectedDate, setSelectedDate] = useState('null');
    let roleid = sessionStorage.getItem('roleid');

    let zonename = sessionStorage.getItem('zonename');
    let regionname = sessionStorage.getItem('regionname');
    let ssaname = sessionStorage.getItem('ssaname');

    console.log('roleid: ' + roleid);
    console.log("Selected Date: " + selectedDate);

    console.log('zonename: ' + zonename);

    console.log('regionname: ' + regionname);

    console.log('ssaname: ' + ssaname);

    console.log('baseurlotp: ' + baseurlotp);

    useEffect(() => {
        if (roleid == "1") {
            fetch(baseurlotp + '/getZoneAPI?zoneId=0')
                .then((response) => response.json())
                .then((data) => {
                    console.log('zones' + JSON.stringify(data.data));
                    setzones(data.data);
                })
                .catch((err) => {
                    console.log(err.message);
                });
        }
        else if (roleid == "2") {
            fetch(baseurlotp + '/getCircleAPI?zoneId=' + zonename + '')
                .then((response) => response.json())
                .then((data) => {
                    console.log('zones' + JSON.stringify(data.data));
                    setregion(data.data);
                })
                .catch((err) => {
                    console.log(err.message);
                });
        }
        else if (roleid == "3") {
            fetch(baseurlotp + '/getSSAAPI?zoneId=' + zonename + '' + '&circleID=' + regionname + '')
                .then((response) => response.json())
                .then((data) => {
                    console.log('zones' + JSON.stringify(data.data));
                    setcity(data.data);
                })
                .catch((err) => {
                    console.log(err.message);
                });
        }

        else {
            console.log('zones' + JSON.stringify(data.data));

        }
    }, []);


    const [msisdnshow, setMsisdnshow] = useState(false);




    const [formdata, setformData] = useState({
        msisdn: '',
        selecttype: '',
        salestype: '',
        citytype: '',
        msisdn: '',
        walletType: ''

    });

    const [data, setData] = useState([]);

    const { selecttype, salestype, msisdn, citytype, walletType } = formdata;

    const [columns, setColumns] = useState([{}]);



    const changeHandler = e => {
        if (e.target.value == '') {
            setformData({ ...formdata, [e.target.name]: [e.target.value] })

        }

        else {

            const zonename = e.target.value
            setformData({ ...formdata, [e.target.name]: [e.target.value] })
            console.log('Passing zonename' + zonename)
            fetch(baseurlotp + '/getCircleAPI?zoneId=' + zonename, {
                method: 'GET', // or 'PUT'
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
    }
    const changeCity = e => {
        if (e.target.value == '') {
            setformData({ ...formdata, [e.target.name]: [e.target.value] })

        } else {
            const circlename = e.target.value
            const zonename = formdata.salestype;
            console.log('Passing city zoneid' + zonename)

            setformData({ ...formdata, [e.target.name]: [e.target.value] })
            console.log('Passing zoneid' + zonename)
            if (roleid == "1") {
                fetch(baseurlotp + '/getSSAAPI?zoneId=' + zonename + '&circleID=' + circlename, {
                    method: 'GET', // or 'PUT'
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
            } else if (roleid == "2") {
                fetch(baseurlotp + '/getSSAAPI?zoneId=' + sessionStorage.getItem('zonename') + '&circleID=' + circlename, {
                    method: 'GET', // or 'PUT'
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

            } else {
                fetch(baseurlotp + '/getSSAAPI?zoneId=' + sessionStorage.getItem('zonename') + '&circleID=' + circlename, {
                    method: 'GET', // or 'PUT'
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
    }

    const setCity = e => {
        const city = e.target.value
        setformData({ ...formdata, [e.target.name]: [e.target.value] })
    }

    const setmssidn = e => {
        setformData({ ...formdata, [e.target.name]: [e.target.value] })
    }

    const setwalletype = e => {
        setformData({ ...formdata, [e.target.name]: [e.target.value] })

    }

    const {
        handleSubmit,
        formState: { errors, isValid },
    } = useForm({
        mode: 'onChange',
    })
    const [loading, setLoading] = useState(false);

    const submitHandler = async (e) => {
        setLoading(true);

        console.log("zoneId=======" + salestype.toString);

        var bodydata = '';
        if (roleid == "1") {
            var bodydata = { "zonename": formdata.salestype + '', "circlename": formdata.selecttype + '', "startDate": format(new Date(selectedDate), 'yyyy-MM') + '', "authorized_mobileNumber": formdata.msisdn + '', "cityname": formdata.citytype + '', "walletType": formdata.walletType + '' }
        }
        else if (roleid == "2") {
            var bodydata = { "zonename": zonename + '', "circlename": formdata.selecttype + '', "selectedDate": format(new Date(selectedDate), 'yyyy-MM') + '', "authorized_mobileNumber": formdata.msisdn + '', "cityname": formdata.citytype + '', "walletType": formdata.walletType + '' }

        }
        else if (roleid == "3") {
            var bodydata = { "zonename": zonename + '', "circlename": regionname + '', "selectedDate": format(new Date(selectedDate), 'yyyy-MM') + '', "authorized_mobileNumber": formdata.msisdn + '', "cityname": formdata.citytype + '', "walletType": formdata.walletType + '' }

        }
        else {
            var bodydata = { "zonename": zonename + '', "circlename": regionname + '', "selectedDate": format(new Date(selectedDate), 'yyyy-MM') + '', "authorized_mobileNumber": formdata.msisdn + '', "cityname": ssaname + '', "walletType": formdata.walletType + '' }

        }

        console.log('bodydata' + JSON.stringify(bodydata));

        setLoading(true);
        setLoading(true);


        setColumns([
            { field: 'datetime', title: 'Datetime' },
            { field: 'circle', title: 'Circle' },
            { field: 'ssa', title: 'SSA' },
            { field: 'dealer_code', title: 'Dealer Code' },
            { field: 'dealer_name', title: 'Dealer Name' },
            { field: 'dealer_number', title: 'Dealer Number' },
            { field: 'opening_balance', title: 'Opening Balance' },
            { field: 'closing_balance', title: 'Closing Balance' },
            { field: 'stock_allocated', title: 'Stock Allocated' },
            { field: 'stock_moved_in', title: 'Stock Moved In' },
            { field: 'stock_moved_out', title: 'Stock Moved Out' },
            { field: 'recharge_topup_sale', title: 'Recharge Topup Sale' },
            { field: 'cancel_amount', title: 'Cancel Amount' },
            { field: 'stock_allocated_canceled', title: 'Stock Allocated Canceled' },
            { field: 'stock_moved_in_canceled', title: 'Stock Moved in Canceled' },
            { field: 'stock_moved_out_canceled', title: 'Stock Moved out Canceled' },
            { field: 'st_pack_amt', title: 'ST Pack Amount' },
            { field: 'add_bonus', title: 'Add Bonus' },
            { field: 'sim_act_amt', title: 'Sim Act Amount' },
            { field: 'postpaid_gsm', title: 'Postpaid GSM' },
            { field: 'dealertype', title: 'Dealer Type' },
            { field: 'category', title: 'Category' },
            { field: 'forfit_balance', title: 'Forfit Balance' },
            { field: 'frc_recovery', title: 'FRC Recovery' },
            //{ field: 'dealer_id', title: 'Dealer ID' },
            //{ field: 'master_dealer_id', title: 'Master Dealer Id' },
            //{ field: 'mindt', title: 'Start Date' },
            //{ field: 'maxdt', title: 'End Date' },
            //{ field: 'diff', title: 'Difference' },                
            //{ field: 'fancy_simswap', title: 'Fancy SIM Swap' },
            //{ field: 'stv_frc_comm', title: 'STV FRC Comm' },
        ])


        // else if (bodydata.zonename == "West Zone") {
        //     setColumns([

        //         { field: 'circle', title: 'Circle' },
        //         { field: 'ssa', title: 'SSA' },
        //         { field: 'dealer_number', title: 'Dealer Number' },
        //         { field: 'dealertype', title: 'Dealer Type' },
        //         { field: 'agenttype', title: 'Agent Type' },
        //         { field: 'dealer_id', title: 'Dealer ID' },
        //         { field: 'dealer_code', title: 'Dealer Code' },
        //         { field: 'dealer_name', title: 'Dealer Name' },
        //         { field: 'master_dealer_id', title: 'Master Dealer Id' },
        //         { field: 'mindt', title: 'Start Date' },
        //         { field: 'maxdt', title: 'End Date' },
        //         { field: 'stock_allocated', title: 'Stock Allocated' },
        //         { field: 'stock_moved_in', title: 'Stock Moved In' },
        //         { field: 'stock_moved_out', title: 'Stock Moved Out' },
        //         { field: 'charge_topup_sale', title: 'Recharge Topup Sale' },
        //         { field: 'cancel_amount', title: 'Cancel Amount' },
        //         { field: 'allocated_canceled', title: 'Stock Allocated Canceled' },
        //         { field: 'stock_moved_in_canceled', title: 'Stock Moved in Canceled' },
        //         { field: 'stock_moved_out_canceled', title: 'Stock Moved out Canceled' },
        //         { field: 'add_bonus', title: 'Add Bonus' },
        //         { field: 'diff', title: 'Difference' },
        //         { field: 'sale_canceled', title: 'Sale Canceled' },
        //         { field: 'debit', title: 'Debit' },
        //         { field: 'credit', title: 'Credit' },
        //         { field: 'fancy_simswap', title: 'Fancy SIM Swap' },
        //         { field: 'stv_frc_comm', title: 'STV FRC Comm' },
        //         { field: 'opening_bal', title: 'Opening Balance' },
        //         { field: 'closing_bal', title: 'Closing Balance' },
        //     ]);
        // }

        // else {
        //     setColumns([
        //         { field: 'datetime', title: 'Datetime' },
        //         { field: 'circle', title: 'Circle' },
        //         { field: 'ssa', title: 'Ssa' },
        //         { field: 'dealer_id', title: 'Dealer Id' },
        //         { field: 'dealer_code', title: 'Dealer Code' },
        //         { field: 'dealer_name', title: 'Dealer Name' },
        //         { field: 'dealer_number', title: 'Dealer Number' },
        //         { field: 'opening_balance', title: 'Opening Balance' },
        //         { field: 'closing_balance', title: 'Closing Balance' },
        //         { field: 'stock_allocated', title: 'Stock Allocated' },
        //         { field: 'stock_moved_in', title: 'Stock Moved In' },
        //         { field: 'stock_moved_out', title: 'Stock Moved Out' },
        //         { field: 'recharge_topup_sale', title: 'Recharge Topup Sale' },
        //         { field: 'diff', title: 'Diff' },
        //         { field: 'cancel_amount', title: 'Cancel Amount' },
        //         { field: 'stock_allocated_canceled', title: 'Stock Allocated Canceled' },
        //         { field: 'stock_moved_in_canceled', title: 'Stock_Moved In Canceled' },
        //         { field: 'stock_moved_out_canceled', title: 'Stock_Moved Out Canceled' },
        //         { field: 'sale_canceled', title: 'Sale Canceled' },
        //     ]);
        // }

        console.log(bodydata);


        setLoading(false);
        setLoading(true);
        const response = await fetch(baseurlotp + '/getSaleReconcillationDetailsMontlyAPI', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(bodydata)

        });

        const logindata = await response.json();

        console.log('reportdata: ' + JSON.stringify(logindata.data));


        if (logindata.status === 500) {
            window.location.href = 'Pagenotfound';
        }
        else if (logindata.status === 404) {
            alert(logindata.data);
            window.location.href = 'SalesReconciliationMonthlyReport';
        }
        else {
            const logindataa = setData(logindata.data);
            setLoading(false);
        }


        var doc = document.getElementById("myForm").reset();
        var res = logindata.data;
        console.log(res);
        if (res.length === 0) {
            alert('No data Found')
        }
        var hed = data.length && Object.keys(data[0]);
    }


    // function downloadCsv() {
    //   var url = '';
    //   if (roleid == "1") {
    //     var url = exportcsvurl + '/reportdata?zonename=' + formdata.salestype + '' + "&circlename=" + formdata.selecttype + '' + "&startDate=" + format(new Date(selectedDate), 'yyyy-MM') + '' +"&cityname=" + formdata.citytype + '' ;


    //   }
    //   else if (roleid == "2") {
    //     var url = exportcsvurl + '/reportdata?zonename=' + zonename + '' + "&circlename=" + formdata.selecttype + '' + "&startDate=" + format(new Date(selectedDate), 'yyyy-MM') + '' +"&cityname=" + formdata.citytype + '' ;

    //   }
    //   else if (roleid == "3") {
    //     var url = exportcsvurl + '/reportdata?zonename=' + zonename + '' + "&circlename=" + regionname + '' + "&startDate=" + format(new Date(selectedDate), 'yyyy-MM') + '' +"&cityname=" + formdata.citytype + '' ;

    //   }
    //   else {
    //     var url = exportcsvurl + '/reportdata?zonename=' + zonename + '' + "&circlename=" + regionname + '' + "&startDate=" + format(new Date(selectedDate), 'yyyy-MM') + '' +"&cityname=" + ssaname + '' ;

    //   }
    //   const anchor = document.createElement("a");
    //   //let url="http://localhost:8080/changepasswordapi/get-completed-list-file?zoneId="+formdata.salestype+''+"&circleId="+formdata.selecttype+''+"&startDate="+formdata.fdate+''+"&endDate="+formdata.tdate+''+"&authorized_mobileNumber="+formdata.msisdn+''+"&ssaId="+formdata.citytype+''+"&walletType="+formdata.walletType+'';

    //   console.log('url' + url)
    //   anchor.href = url;
    //   // anchor.download = 'FILE_NAME';

    //   document.body.appendChild(anchor);
    //   anchor.click();
    //   document.body.removeChild(anchor);
    // }

    function displayVisible() {
        document.getElementById("display-property").style.display = "block";
    }
    const options = { exportButton: { csv: true }, exportFileName: 'Sales_Reconciliation_Report', exportAllData: true, search: false }

    const [show, setShow] = useState(true);
   
        return (

            <div className={show ? '' : null}  style={{  marginTop: "100px", marginLeft: "210px"}}>
                <div className='slide-toggle' onClick={() => setShow(!show)}>
                    <Sidebar />
                    <div className="row d-flex justify-content-center">
                  <div className='col-lg-12 offset-2 form-box form_box_cust border rounded shadow-sm p-4'>

                            <h4 className="rep-name text-center">SALES RECONCILIATION MONTHLY REPORT</h4>
                            <div class="form-box form_box_cust ">
                                <div class="form-section" >

                                    <form onSubmit={handleSubmit(submitHandler)} id="myForm">
                                        <div className='row'>
                                            <div className='col-lg-4'>
                                                <div class="form-group">
                                                    <label for="Date" className="lable-cus ">Select Zone</label>
                                                    <select name="salestype" class="form-select" required value={salestype} onChange={changeHandler}>
                                                        <option value=""> -- Select    -- </option>
                                                        {zones.map((zone) => <option value={zone.z_fullName}>{zone.z_fullName}</option>)}
                                                    </select>
                                                </div>
                                            </div>
                                            <div className='col-lg-4'>
                                                <div class="form-group">
                                                    <label for="Date" className="lable-cus">Select Circle</label>
                                                    <select class="form-select" value={selecttype} name="selecttype" onChange={changeCity}>
                                                        <option value=""> -- Select    -- </option>
                                                        {region.map((regiondata) => <option value={regiondata.r_fullname}>{regiondata.r_fullname}</option>)}

                                                    </select>
                                                </div>
                                            </div>
                                            <div className='col-lg-4'>
                                                <div class="form-group mb-2">
                                                    <label for="Date" className="lable-cus">Select SSA</label>
                                                    <select class="form-select" value={citytype} name="citytype" onChange={setCity}>
                                                        <option value=""> -- Select    -- </option>
                                                        {city.map((cityes) => <option value={cityes.c_fullname}>{cityes.c_fullname}</option>)}
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                        <div className='row'>
                                            {/* <div className='col-lg-4'>
                                                <div class="form-group mb-2">
                                                    <label for="Date" className="lable-cus">Wallet Type</label>
                                                    <select class="form-select" required value={walletType} name="walletType" onChange={setwalletype}>
                                                        <option value=''>--Select--</option>
                                                        {/*<option value="3">CBP</option>*
                                                        <option value="1" selected>CTOPUP</option>
                                                    </select>
                                                </div>
                                            </div> */}
                                            <div className='col-lg-4'>
                                                <div class="form-group">
                                                    <label className="lable-cus">
                                                        MSISDN
                                                    </label>
                                                    <input type="text" class="form-control" value={msisdn} onChange={setmssidn} name='msisdn' placeholder="Msisdn" />
                                                </div>
                                            </div>

                                            <div className='col-lg-4 mb-2'>

                                                <div class="form-group">
                                                    <label for="Date" className="lable-cus">Date</label>
                                                    <input type="month" class="form-control" value={selectedDate} onChange={(event) => setSelectedDate(event.target.value)} required />
                                                </div>
                                            </div>
                                        </div>


                                        {msisdnshow ?
                                            <div class="form-group">
                                                <label>Sales Person Number</label>
                                                <input type="name" class="form-control" value={msisdn} onChange={changeHandler} name='msisdn' placeholder="Msisdn" />
                                            </div> : null
                                        }



                                        <center>
                                            <button type="submit" name='submit' className="btn btn-primary login-bnt" onClick={displayVisible}>Submit</button>
                                            {/* <button type="submit" name='export' className="btn btn-primary login-bnt mx-3"  onClick={downloadCsv}>ExportCsv</button> */}
                                        </center>
                                    </form>                                    
                                </div>
                            </div>
                        </div>

                        <div className="row d-flex justify-content-center my-4" >
                            <div className="col-lg-8" id='display-property' >

                                <ThemeProvider theme={defaultMaterialTheme}>
                                    <MaterialTable
                                        columns={columns}
                                        data={data}
                                        isLoading={loading}
                                        title=''
                                        options={options}
                                    />
                                </ThemeProvider>

                            </div>
                        </div>
                    </div>
                </div>
            </div>

        )
    }




export default SalesReconciliationMonthlyReport;