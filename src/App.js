import 'bootstrap/dist/css/bootstrap.min.css';
import Login from './screens/signin/Login';
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import './App.css';
import ReactDOM from "react-dom/client";
import withClearCache from './ClearCache';
import Homepage from './screens/homepage/Homepage';
import SalesReconciliation from './pages/SalesReconciliation';
import FrcReport from './pages/FrcReport';
import Pagenotfound from './pages/Pagenotfound';
import PaymentReceivedReport from './pages/PaymentReceivedReport';
import Cbpcommissionreport from './pages/Cbpcommissionreport';
import Cbpsalesreport from './pages/Cbpsalesreport';
import Landlinereport from './pages/Landlinereport';
import UserCheck from './pages/UserCheck';
import UserCreation from './pages/UserCreation';
import UserDetails from './pages/UserDetails';
import UserProfile from './pages/UserProfile';
import ChangePassword from './pages/ChangePassword';
import Stockmanagement from '../src/pages/Stockmanagement';
import Franchiseaddbalance from '../src/pages/Franchiseaddbalance'
import SalesReconciliationMonthlyReport from './pages/SalesReconciliatonMonthlyReport';
// import SimsaleReport from './pages/VanitiyNumberSaleReport';
import ChangePass from './screens/signin/Changepass';
import DealerCreationReport from './pages/DealerCreationReport';
import Dealerstatuschangereport from './pages/Dealerstatuschangereport';
import Portaltransactionreport from './pages/Portaltransactionreport';
import TransactionReport from './pages/TransactionReport';
import DenominationReport from './pages/DenominationReport';
import WalletAdjustmentReport from './pages/WalletAdjustmentReport';
import StockAllocationReport from './pages/StockAllocationrReport';
import SalesReportsPrepaid from './pages/SalesReportsPrepaid';
import VarepReports from './pages/VarepReports';
import Walletpassbook from './pages/Walletpassbook';
import ReversalReport from './pages/ReversalReport';
import Postpaidcommission from './pages/Postpaidcommission';
import MNPCommissionReport from './pages/MNPCommissionReport';
import Dealerwalletbalance from './pages/Dealerwalletbalance';
import FailureTransactionDescription from './pages/FailureTransactionDescription';
import ChannelWiseRevenueReport from './pages/ChannelWiseRevenueReport';
import StockCanecllationReport from './pages/StockCanecllationReport';
import CircleSubscriberBasedReport from './pages/CircleSubscriberBasedReport';
import SimswapReport from './pages/SimswapReport';
import Modifyuser from './pages/Modifyuser';
import Modifyuseredit from './pages/Modifyuseredit';
import Lowbalancereport from './pages/Lowbalancereport';
import Topperformer from './pages/Topperformer';
import Categorywiseactivepos from './pages/Categorywiseactivepos';
import PVSTV from './pages/PVSTV';
import M2MReport from './pages/M2MReport';
import Header from './components/Header/Header';
import Sidebar from './components/sidebar/Sidebar';
import VarepQueueActivation from './pages/VarepQueueActivation';
import ForgotPassword from './pages/ForgotPassword';
import EpinReport from './pages/EpinReport';
import Footer from './pages/Footer';
import { useEffect } from 'react';
import SessionExpiryModal from './pages/SessionExpiryModal';
import ChannelWiseActivationReport from './pages/ChannelWiseActivationReport';
import MnpReport from './pages/MnpReport';
import ModifyScreenPermissions from './pages/ModifyScreenPermissions';
import ModifyUserScreenPermission from './pages/ModifyUserScreenPermission';
import ResetPassword from './pages/ResetPassword';
import SimInventory from './pages/SimInventory';
import Dashboard from './components/Dashboard/Dashboard';
import VanitiyNumberSaleReport from './pages/VanitiyNumberSaleReport';
import BtsReport from './pages/BtsReport';
import Ztlreport from './pages/Ztlreport';
import BulkRecharge from './pages/BulkRecharge';
import Frachiseaddbalance from '../src/pages/Franchiseaddbalance';


function App() {

  const isLogin = sessionStorage.getItem('isLoggedIn');
  const navigate = useNavigate();



  useEffect(() => {
    const disableRightClick = (e) => e.preventDefault();
    document.addEventListener("contextmenu", disableRightClick);

    const disableInspectKeys = (e) => {
      if (
        e.keyCode === 123 ||
        (e.ctrlKey && e.shiftKey && (e.keyCode === 73 || e.keyCode === 74)) ||
        (e.ctrlKey && e.keyCode === 85)
      ) {
        e.preventDefault();
      }
    };
    document.addEventListener("keydown", disableInspectKeys);

    return () => {
      document.removeEventListener("contextmenu", disableRightClick);
      document.removeEventListener("keydown", disableInspectKeys);
    };
  }, []);

  return (
    <>
      {isLogin === "true" ? (
        <>
          <Header />
          <div className='row'>
            <div className='col-lg-2 col-sm-2 col-xl-2 col-md-2 col-xxl-2 position-fixed overflowY-auto'>
              <Sidebar />
            </div>
            <div className='col-10 offset-lg-2 offset-md-4 offset-sm-2 offset-xl-2 mt-5 ' >
              <Routes>
                <Route path="/Dashboard" element={<Dashboard />} />

                <Route path="/SalesReconciliation" element={<SalesReconciliation />} />
                <Route path="/FrcReport" element={<FrcReport />} />
                <Route path="/ChannelWiseActivationReport" element={<ChannelWiseActivationReport />} />
                <Route path='/ModifyPermissions' element={<ModifyScreenPermissions />} />
                <Route path='/ModifyUserScreenPermissions' element={<ModifyUserScreenPermission />} />
                <Route path='/Pagenotfound' element={<Pagenotfound />} />
                <Route path='/ReversalReport' element={<ReversalReport />} />
                <Route path='/Postpaidcommission' element={<Postpaidcommission />} />
                <Route path='/MNPCommissionReport' element={<MNPCommissionReport />} />
                <Route path='/Dealerwalletbalance' element={<Dealerwalletbalance />} />
                <Route path='/PaymentReceivedReport' element={<PaymentReceivedReport />} />
                <Route path='/FailureTransactionDescription' element={<FailureTransactionDescription />} />
                <Route path='/ChannelWiseRevenueReport' element={<ChannelWiseRevenueReport />} />
                <Route path='/StockCanecllationReport' element={<StockCanecllationReport />} />
                <Route path='/SimswapReport' element={<SimswapReport />} />
                <Route path='/EpinReport' element={<EpinReport />} />
                <Route path='/CircleSubscriberBasedReport' element={<CircleSubscriberBasedReport />} />
                <Route path='/Cbpcommissionreport' element={<Cbpcommissionreport />} />
                <Route path='/Cbpsalesreport' element={<Cbpsalesreport />} />
                <Route path='/Landlinereport' element={<Landlinereport />} />
                <Route path='/UserCheck' element={<UserCheck />} />
                <Route path='/UserCreation' element={<UserCreation />} />
                <Route path='/UserDetails' element={<UserDetails />} />
                <Route path='/UserProfile' element={<UserProfile />} />
                <Route path='/ChangePassword' element={<ChangePassword />} />
                <Route path='/Changepass' element={<ChangePass />} />
                <Route path='/VanitiyNumberSaleReport' element={<VanitiyNumberSaleReport />} />
                <Route path='/ModifyUser' element={<Modifyuser />} />
                <Route path='/ModifyUseredit' element={<Modifyuseredit />} />
                <Route path='/Stockmanagement' element={<Stockmanagement />} />

                <Route path='/BulkRecharge' element={<BulkRecharge />} />
                <Route path='/BTSReport' element={<BtsReport />} />
                <Route path='/FranchiseAddBalanceReport' element={<Frachiseaddbalance />} />
                <Route path="/SalesReconciliationMonthlyReport" element={<SalesReconciliationMonthlyReport />} />
                <Route path="/DealerCreationReport" element={<DealerCreationReport />} />
                <Route path="/VarepQueueActivation" element={<VarepQueueActivation />} />
                <Route path="/Dealerstatuschangereport" element={<Dealerstatuschangereport />} />
                <Route path="/Portaltransactionreport" element={<Portaltransactionreport />} />
                <Route path="/Transactionreport" element={<TransactionReport />} />
                <Route path="/Denominationreport" element={<DenominationReport />} />
                <Route path="/WalletAdjustmentreport" element={<WalletAdjustmentReport />} />
                <Route path="/StockAllocationReport" element={<StockAllocationReport />} />
                <Route path="/SalesReportsPrepaid" element={<SalesReportsPrepaid />} />
                <Route path="/MNPReport" element={<MnpReport />} />
                <Route path="/VarepReports" element={<VarepReports />} />
                <Route path="/WalletPassbook" element={<Walletpassbook />} />
                <Route path="/Lowbalancereport" element={<Lowbalancereport />} />
                <Route path="/Topperformer" element={<Topperformer />} />
                <Route path="/Categorywiseactivepos" element={<Categorywiseactivepos />} />
                <Route path="/PVSTV" element={<PVSTV />} />
                <Route path="/13Digitm2mreport" element={<M2MReport />} />
                <Route path="/Ztlreport" element={<Ztlreport />} />
                <Route path="/SimInventoryReport" element={<SimInventory />} />

                <Route path="/FranchiseAddBalanceReport" element={<Franchiseaddbalance />} />
              </Routes>

            </div>

          </div>
        </>
      ) : (
        <Routes>
          <Route path="/Login" element={<Login />} />
          <Route path="/Changepass" element={<ChangePass />} />
          <Route path="/ResetPassword" element={<ResetPassword />} />
          <Route path="/ForgotPassword" element={<ForgotPassword />} />
          <Route path="*" element={<Navigate to="/Login" />} />
        </Routes>
      )}
      <Footer />
    </>

  );
}

export default App;
