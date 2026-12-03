import React, { useState, useEffect } from "react";
import { Link, useLocation } from 'react-router-dom';
import { getRouterUrl } from '../configloader';
import './sidebar.css';

const Sidebar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [step1, setStep1] = useState(1);
  let zonename = localStorage.getItem('zonename');
  const roleid = Number(localStorage.getItem('role_Id'));
  let uname1 = localStorage.getItem('hrmsId');
  const location = useLocation();
  const [data, setData] = useState([]);
  const [status, setstatus] = useState(null);
  const [error, setError] = useState(null);
  const [Showuser, setShowuser] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const [isUseropen, setisUseropen] = useState(false);
  const [isReportsopen, setisReportsopen] = useState(false);
  const [routerUrl, setRouterUrl] = useState("");
  const [sidebarWidth, setSidebarWidth] = useState('280px');
  const DropdownIcon = ({ isOpen }) => (
    <svg
      className="dropdown-icon"
      viewBox="-6.5 0 32 32"
      style={{
        width: '1.2em',
        height: '1.2em',
        transform: isOpen ? 'rotate(180deg)' : 'none',
        transition: 'transform 0.2s ease-in-out',
        marginLeft: 'auto'
      }}
    >
      <path d="M18.813 11.406l-7.906 9.906c-0.75 0.906-1.906 0.906-2.625 0l-7.906-9.906c-0.75-0.938-0.375-1.656 0.781-1.656h16.875c1.188 0 1.531 0.719 0.781 1.656z" />
    </svg>
  );

  const reportsPaths = [
    '/CategoryWiseActivePos',
    '/ChannelWiseRevenueReport',
    '/PVSTV',
    '/Dealerstatuschangereport',
    '/DealerCreationReport',
    '/EpinReport',
    '/ChannelWiseActivationReport',
    '/FrcReport',
    '/Lowbalancereport',
    '/BTSReport',
    '/FranchiseAddBalanceReport',
    '/BulkRecharge',
    '/Landlinereport',
    '/MNPCommissionReport',
    '/MNPReport',
    '/Portaltransactionreport',
    '/SimInventoryReport',
    '/StockAllocationReport',
    '/SimSwapReport',
    '/SalesReportsPrepaid',
    '/SalesReconciliation',
    '/Transactionreport',
    '/Topperformer',
    '/VanityNumberSaleReport',
    '/WalletPassbook',
    '/WalletAdjustmentreport',
    '/13Digitm2mreport',
    '/VarepQueueActivation',
    '/ZtlReport'
  ];

  const userManagementPaths = [
    '/UserCreation',
    '/ModifyUser',
    '/ModifyPermissions',
    '/UserDetails'
  ];

  const isReportsPath = (path) => {
    return reportsPaths.some(reportPath => path === reportPath);
  };

  const isUserManagementPath = (path) => {
    return userManagementPaths.some(userPath => path === userPath);
  };

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;

      if (width >= 1920) {
        setSidebarWidth('320px');
      } else if (width >= 1680) {
        setSidebarWidth('300px');
      } else if (width >= 1440) {
        setSidebarWidth('280px');
      } else if (width >= 1366) {
        setSidebarWidth('270px');
      } else if (width >= 1280) {
        setSidebarWidth('260px');
      } else if (width >= 1024) {
        setSidebarWidth('240px');
      } else {
        setSidebarWidth('100%');
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isReportsPath(location.pathname)) {
      setisReportsopen(true);
    }
    if (isUserManagementPath(location.pathname)) {
      setisUseropen(true);
    }
  }, [location.pathname]);

  useEffect(() => {
    const fetchRouterUrl = async () => {
      try {
        const url = await getRouterUrl();
        setRouterUrl(url);
      } catch (error) {
        console.error("Error fetching base URL:", error);
      }
    };

    fetchRouterUrl();
  }, []);

  const [permissions, setPermissions] = useState({});
  useEffect(() => {
    const reportsPermission = {
      categoryWiseActivePosStatus: localStorage.getItem('categoryWiseActivePosStatus') === '1',
      channelWiseReport: localStorage.getItem('channelWiseReport') === '1',
      dealerStatusReport: localStorage.getItem('dealerStatusReport') === '1',
      dealerCreationReport: localStorage.getItem('dealerCreationReport') === '1',
      epinReport: localStorage.getItem('epinReport') === '1',
      frcStvChannelReport: localStorage.getItem('frcStvChannelReport') === '1',
      frcStvReport: localStorage.getItem('frcStvReport') === '1',
      btsReport: localStorage.getItem('btsReport') === '1',
      bulkRechargeReport: localStorage.getItem('bulkRechargeReport') === '1',
      lowBalanceReport: localStorage.getItem('lowBalanceReport') === '1',
      mnpCommissionReport: localStorage.getItem('mnpCommissionReport') === '1',
      mnpReport: localStorage.getItem('mnpReport') === '1',
      portalTransactionReport: localStorage.getItem('portalTransactionReport') === '1',
      pvStvReport: localStorage.getItem('pvStvReport') === '1',
      stockAllocationReport: localStorage.getItem('stockAllocationReport') === '1',
      salesReport: localStorage.getItem('salesReport') === '1',
      salesReconciliationReport: localStorage.getItem('salesReconciliationReport') === '1',
      selfcareAppReport: localStorage.getItem('selfcareAppReport') === '1',
      topPerformerReport: localStorage.getItem('topPerformerReport') === '1',
      walletPassbookReport: localStorage.getItem('walletPassbookReport') === '1',
      walletAdjustmentReport: localStorage.getItem('walletAdjustmentReport') === '1',
      thirteenDigitM2mReport: localStorage.getItem('thirteenDigitM2mReport') === '1',
      simInventoryReport: localStorage.getItem('simInventoryReport') === '1',
      simSwapReport: localStorage.getItem('simSwapReport') === '1',
      fancySaleReport: localStorage.getItem('fancySaleReport') === '1',
      landlineReport: localStorage.getItem('landlineReport') === '1',
      franchiseAddBalance: localStorage.getItem('franchiseAddBalance') === '1',
      ztlReport: localStorage.getItem('ztlReport') === '1',
      varepActivatedReport: localStorage.getItem('varepActivatedReport') === '1',
    };
    setPermissions(reportsPermission);
  }, []);
  const isActive = (path) => {
    return location.pathname === path;
  };

  const handleSubmenuItemClick = () => {
    setisReportsopen(true);
  };
  const handleUserSubmenuItemClick = () => {
    setisUseropen(true);
  };
  const toggleReports = () => {
    setisReportsopen(!isReportsopen);
  };
  const toggleUsermanagement = () => {
    setisUseropen(!isUseropen);
  };

  const logout = () => {
    setError(null);
    const storedHrmsId = localStorage.getItem("hrmsId");
    const uname1 = storedHrmsId ? JSON.parse(storedHrmsId) : "";
    const API = `${routerUrl}/ctopup-api-reports/logout?hrmsId=${encodeURIComponent(uname1)}`;
    fetch(API)
      .then((response) =>
        response.json().then((data) => ({ status: response.status, body: data }))
      )
      .then(({ status, body }) => {
        if (status === 200) {
          const savedHrmsId = localStorage.getItem("saveHrmsId");
          const savedPassword = localStorage.getItem("savePassword");
          sessionStorage.clear();
          localStorage.clear();
          if (savedHrmsId) localStorage.setItem("saveHrmsId", savedHrmsId);
          if (savedPassword) localStorage.setItem("savePassword", savedPassword);
          window.location.href = "/";
        } else {
          setError(body.message || "Logout failed. Please try again.");
        }
      })
      .catch((error) => {
        console.error("Logout error:", error);
        setError("Something went wrong. Please try again later.");
      });
  };

  return (
    <aside className="sidebar bg-light border-end" style={{ width: sidebarWidth }}>
      <div className="sidebar-container-inner">
        <ul className="sidebar_multi_li">
          <li className={`nav-item ${isActive('/Dashboard') ? 'active' : ''}`}>
            <Link
              to="/Dashboard"
              className="d-flex align-items-center button-s text-black"
            >
              <span className="nav-icon">
                <i className="fa-solid fa-house"></i>
              </span>
              <span className="nav-item-text">Dashboard</span>
            </Link>
          </li>
          <li className={`nav-item ${isReportsPath(location.pathname) || isReportsopen ? 'active' : ''}`}>
            <div
              className="d-flex align-items-center justify-content-between button-s text-black"
              onClick={toggleReports}
              style={{ cursor: 'pointer' }}
            >
              <div className="d-flex align-items-center flex-grow-1">
                <span className="nav-icon">
                  <i className="fa fa-file-text"></i>
                </span>
                <span className="nav-item-text">Reports</span>
              </div>
              <DropdownIcon isOpen={isReportsopen} />
            </div>
            {isReportsopen && (
              <ul className="submenu3 open">
                {permissions.btsReport && (
                  <li>
                    <Link
                      to="/BTSReport"
                      className={`d-flex align-items-center  ${isActive('/BTSReport') ? 'active' : ''}`}
                      onClick={handleSubmenuItemClick}
                    >
                      <span className="submenu-icon">
                        <i className="fa-solid fa-file"></i>
                      </span>
                      <span className="submenu-text">BTS Report</span>
                    </Link>
                  </li>
                )}

                {permissions.bulkRechargeReport && (
                  <li>
                    <Link
                      to="/BulkRecharge"
                      className={`d-flex align-items-center ${isActive('/BulkRecharge') ? 'active' : ''}`}
                      onClick={handleSubmenuItemClick}
                    >
                      <span className="submenu-icon">
                        <i className="fa-solid fa-file"></i>
                      </span>
                      <span className="submenu-text">Bulk Recharge Report</span>
                    </Link>
                  </li>
                )}

                {permissions.categoryWiseActivePosStatus && (
                  <li>
                    <Link
                      to="/CategoryWiseActivePos"
                      className={`d-flex align-items-center ${isActive('/CategoryWiseActivePos') ? 'active' : ''}`}
                      onClick={handleSubmenuItemClick}
                    >
                      <span className="submenu-icon">
                        <i className="fa-solid fa-file"></i>
                      </span>
                      <span className="submenu-text">Category Wise Active POS Report</span>
                    </Link>
                  </li>
                )}
                {permissions.channelWiseReport && (
                  <li>
                    <Link
                      to="/ChannelWiseRevenueReport"
                      className={`d-flex align-items-center ${isActive('/ChannelWiseRevenueReport') ? 'active' : ''}`}
                      onClick={handleSubmenuItemClick}
                    >
                      <span className="submenu-icon">
                        <i className="fa-solid fa-file"></i>
                      </span>
                      <span className="submenu-text">Channel Wise Report</span>
                    </Link>
                  </li>
                )}
                {permissions.pvStvReport && (
                  <li>
                    <Link
                      to="/PVSTV"
                      className={`d-flex align-items-center ${isActive('/PVSTV') ? 'active' : ''}`}
                      onClick={handleSubmenuItemClick}
                    >
                      <span className="submenu-icon">
                        <i className="fa-solid fa-file"></i>
                      </span>
                      <span className="submenu-text">Ctopup Recharge Report</span>
                    </Link>
                  </li>
                )}
                {permissions.dealerStatusReport && (
                  <li>
                    <Link
                      to="/Dealerstatuschangereport"
                      className={`d-flex align-items-center ${isActive('/Dealerstatuschangereport') ? 'active' : ''}`}
                      onClick={handleSubmenuItemClick}
                    >
                      <span className="submenu-icon">
                        <i className="fa-solid fa-file"></i>
                      </span>
                      <span className="submenu-text">Dealer Status Report</span>
                    </Link>
                  </li>
                )}
                {permissions.dealerCreationReport && (
                  <li>
                    <Link
                      to="/DealerCreationReport"
                      className={`d-flex align-items-center ${isActive('/DealerCreationReport') ? 'active' : ''}`}
                      onClick={handleSubmenuItemClick}
                    >
                      <span className="submenu-icon">
                        <i className="fa-solid fa-file"></i>
                      </span>
                      <span className="submenu-text">Dealer Creation Report</span>
                    </Link>
                  </li>
                )}
                {permissions.epinReport && (
                  <li>
                    <Link
                      to="/EpinReport"
                      className={`d-flex align-items-center ${isActive('/EpinReport') ? 'active' : ''}`}
                      onClick={handleSubmenuItemClick}
                    >
                      <span className="submenu-icon">
                        <i className="fa-solid fa-file"></i>
                      </span>
                      <span className="submenu-text">Epin Report</span>
                    </Link>
                  </li>
                )}
                {permissions.franchiseAddBalance && (

                  <li>
                    <Link
                      to="/FranchiseAddBalanceReport"
                      className={`d-flex align-items-center ${isActive('/FranchiseAddBalanceReport') ? 'active' : ''}`}
                      onClick={handleSubmenuItemClick}
                    >
                      <span className="submenu-icon">
                        <i className="fa-solid fa-file"></i>
                      </span>
                      <span className="submenu-text">Franchise Add Balance Report</span>
                    </Link>
                  </li>
                )}
                {permissions.frcStvChannelReport && (
                  <li>
                    <Link
                      to="/ChannelWiseActivationReport"
                      className={`d-flex align-items-center ${isActive('/ChannelWiseActivationReport') ? 'active' : ''}`}
                      onClick={handleSubmenuItemClick}
                    >
                      <span className="submenu-icon">
                        <i className="fa-solid fa-file"></i>
                      </span>
                      <span className="submenu-text">FRC/STV Channel Report</span>
                    </Link>
                  </li>
                )}
                {permissions.frcStvReport && (
                  <li>
                    <Link
                      to="/FrcReport"
                      className={`d-flex align-items-center ${isActive('/FrcReport') ? 'active' : ''}`}
                      onClick={handleSubmenuItemClick}
                    >
                      <span className="submenu-icon">
                        <i className="fa-solid fa-file"></i>
                      </span>
                      <span className="submenu-text">FRC/STV Report</span>
                    </Link>
                  </li>
                )}
                {permissions.lowBalanceReport && (
                  <li>
                    <Link
                      to="/Lowbalancereport"
                      className={`d-flex align-items-center ${isActive('/Lowbalancereport') ? 'active' : ''}`}
                      onClick={handleSubmenuItemClick}
                    >
                      <span className="submenu-icon">
                        <i className="fa-solid fa-file"></i>
                      </span>
                      <span className="submenu-text">Low Balance Report</span>
                    </Link>
                  </li>
                )}

                {permissions.landlineReport && (
                  <li>
                    <Link
                      to="/Landlinereport"
                      className={`d-flex align-items-center ${isActive('/Landlinereport') ? 'active' : ''}`}
                      onClick={handleSubmenuItemClick}
                    >
                      <span className="submenu-icon">
                        <i className="fa-solid fa-file"></i>
                      </span>
                      <span className="submenu-text">Landline Report</span>
                    </Link>
                  </li>
                )}

                {permissions.mnpCommissionReport && (
                  <li>
                    <Link
                      to="/MNPCommissionReport"
                      className={`d-flex align-items-center ${isActive('/MNPCommissionReport') ? 'active' : ''}`}
                      onClick={handleSubmenuItemClick}
                    >
                      <span className="submenu-icon">
                        <i className="fa-solid fa-file"></i>
                      </span>
                      <span className="submenu-text">MNP Commission Report</span>
                    </Link>
                  </li>
                )}

                {permissions.mnpReport && (
                  <li>
                    <Link
                      to="/MNPReport"
                      className={`d-flex align-items-center ${isActive('/MNPReport') ? 'active' : ''}`}
                      onClick={handleSubmenuItemClick}
                    >
                      <span className="submenu-icon">
                        <i className="fa-solid fa-file"></i>
                      </span>
                      <span className="submenu-text">MNP Report</span>
                    </Link>
                  </li>
                )}

                {(roleid === 1 || roleid === 2) && permissions.portalTransactionReport && (
                  <li>
                    <Link
                      to="/Portaltransactionreport"
                      className={`d-flex align-items-center ${isActive('/Portaltransactionreport') ? 'active' : ''}`}
                      onClick={handleSubmenuItemClick}
                    >
                      <span className="submenu-icon">
                        <i className="fa-solid fa-file"></i>
                      </span>
                      <span className="submenu-text">Portal Transaction Report</span>
                    </Link>
                  </li>
                )}

                {(roleid === 1 || roleid === 2) && permissions.simInventoryReport && (
                  <li>
                    <Link
                      to="/SimInventoryReport"
                      className={`d-flex align-items-center ${isActive('/SimInventoryReport') ? 'active' : ''}`}
                      onClick={handleSubmenuItemClick}
                    >
                      <span className="submenu-icon">
                        <i className="fa-solid fa-file"></i>
                      </span>
                      <span className="submenu-text">Sim Inventory Report</span>
                    </Link>
                  </li>
                )}

                {(roleid == 1 || roleid == 2) && permissions.stockAllocationReport && (
                  <li>
                    <Link
                      to="/StockAllocationReport"
                      className={`d-flex align-items-center ${isActive('/StockAllocationReport') ? 'active' : ''}`}
                      onClick={handleSubmenuItemClick}
                    >
                      <span className="submenu-icon">
                        <i className="fa-solid fa-file"></i>
                      </span>
                      <span className="submenu-text">Stock Allocation Report</span>
                    </Link>
                  </li>
                )}

                {permissions.simSwapReport && (
                  <li>
                    <Link
                      to="/SimSwapReport"
                      className={`d-flex align-items-center ${isActive('/SimSwapReport') ? 'active' : ''}`}
                      onClick={handleSubmenuItemClick}
                    >
                      <span className="submenu-icon">
                        <i className="fa-solid fa-file"></i>
                      </span>
                      <span className="submenu-text">Sim Swap Report</span>
                    </Link>
                  </li>
                )}

                {permissions.salesReport && (
                  <li>
                    <Link
                      to="/SalesReportsPrepaid"
                      className={`d-flex align-items-center ${isActive('/SalesReportsPrepaid') ? 'active' : ''}`}
                      onClick={handleSubmenuItemClick}
                    >
                      <span className="submenu-icon">
                        <i className="fa-solid fa-file"></i>
                      </span>
                      <span className="submenu-text">Sales Reports</span>
                    </Link>
                  </li>
                )}

                {permissions.salesReconciliationReport && (
                  <li>
                    <Link
                      to="/SalesReconciliation"
                      className={`d-flex align-items-center ${isActive('/SalesReconciliation') ? 'active' : ''}`}
                      onClick={handleSubmenuItemClick}
                    >
                      <span className="submenu-icon">
                        <i className="fa-solid fa-file"></i>
                      </span>
                      <span className="submenu-text">Sales Reconciliation</span>
                    </Link>
                  </li>
                )}

                {(roleid === 1 || roleid === 2) && permissions.selfcareAppReport && (
                  <li>
                    <Link
                      to="/Transactionreport"
                      className={`d-flex align-items-center ${isActive('/Transactionreport') ? 'active' : ''}`}
                      onClick={handleSubmenuItemClick}
                    >
                      <span className="submenu-icon">
                        <i className="fa-solid fa-file"></i>
                      </span>
                      <span className="submenu-text">Selfcare App Report</span>
                    </Link>
                  </li>
                )}

                {permissions.topPerformerReport && (
                  <li>
                    <Link
                      to="/Topperformer"
                      className={`d-flex align-items-center ${isActive('/Topperformer') ? 'active' : ''}`}
                      onClick={handleSubmenuItemClick}
                    >
                      <span className="submenu-icon">
                        <i className="fa-solid fa-file"></i>
                      </span>
                      <span className="submenu-text">Top Performer</span>
                    </Link>
                  </li>
                )}

                {permissions.fancySaleReport && (
                  <li>
                    <Link
                      to="/VanitiyNumberSaleReport"
                      className={`d-flex align-items-center ${isActive('/VanityNumberSaleReport') ? 'active' : ''}`}
                      onClick={handleSubmenuItemClick}
                    >
                      <span className="submenu-icon">
                        <i className="fa-solid fa-file"></i>
                      </span>
                      <span className="submenu-text">Vanity Number Sale</span>
                    </Link>
                  </li>
                )}
                {permissions.varepActivatedReport && (
                  <li>
                    <Link
                      to="/VarepQueueActivation"
                      className={`d-flex align-items-center ${isActive('/VarepQueueActivation') ? 'active' : ''}`}
                      onClick={handleSubmenuItemClick}
                    >
                      <span className="submenu-icon">
                        <i className="fa-solid fa-file"></i>
                      </span>
                      <span className="submenu-text">Varep Activity Report</span>
                    </Link>
                  </li>
                )}
                {permissions.walletPassbookReport && (
                  <li>
                    <Link
                      to="/WalletPassbook"
                      className={`d-flex align-items-center ${isActive('/WalletPassbook') ? 'active' : ''}`}
                      onClick={handleSubmenuItemClick}
                    >
                      <span className="submenu-icon">
                        <i className="fa-solid fa-file"></i>
                      </span>
                      <span className="submenu-text">Wallet Passbook</span>
                    </Link>
                  </li>
                )}

                {permissions.walletAdjustmentReport && (
                  <li>
                    <Link
                      to="/WalletAdjustmentreport"
                      className={`d-flex align-items-center ${isActive('/WalletAdjustmentreport') ? 'active' : ''}`}
                      onClick={handleSubmenuItemClick}
                    >
                      <span className="submenu-icon">
                        <i className="fa-solid fa-file"></i>
                      </span>
                      <span className="submenu-text">Wallet Adjustment</span>
                    </Link>
                  </li>
                )}
                {permissions.ztlReport && (
                  <li>
                    <Link
                      to="/ZtlReport"
                      className={`d-flex align-items-center ${isActive('/ZtlReport') ? 'active' : ''}`}
                      onClick={handleSubmenuItemClick}
                    >
                      <span className="submenu-icon">
                        <i className="fa-solid fa-file"></i>
                      </span>
                      <span className="submenu-text">ZTL Report</span>
                    </Link>
                  </li>
                )}

                {permissions.thirteenDigitM2mReport && (
                  <li>
                    <Link
                      to="/13Digitm2mreport"
                      className={`d-flex align-items-center ${isActive('/13Digitm2mreport') ? 'active' : ''}`}
                      onClick={handleSubmenuItemClick}
                    >
                      <span className="submenu-icon">
                        <i className="fa-solid fa-file"></i>
                      </span>
                      <span className="submenu-text">13 Digit M2M Report</span>
                    </Link>
                  </li>
                )}
              </ul>
            )}
          </li>
          <li className={`nav-item ${isUserManagementPath(location.pathname) || isUseropen ? 'active' : ''}`}>
            <div
              className="d-flex align-items-center justify-content-between button-s text-black"
              onClick={toggleUsermanagement}
              style={{ cursor: 'pointer' }}
            >
              <div className="d-flex align-items-center flex-grow-1">
                <span className="nav-icon">
                  <i className="fa-solid fa-user-plus"></i>
                </span>
                <span className="nav-item-text">User Management</span>
              </div>
              <DropdownIcon isOpen={isUseropen} />
            </div>

            {isUseropen && (
              <ul className="submenu3 open">
                <li>
                  <Link
                    to="/UserCreation"
                    className={`d-flex align-items-center ${isActive('/UserCreation') ? 'active' : ''}`}
                    onClick={handleUserSubmenuItemClick}
                  >
                    <span className="submenu-icon">
                      <i className="fa-solid fa-user-plus"></i>
                    </span>
                    <span className="submenu-text">User Creation</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/ModifyUser"
                    className={`d-flex align-items-center ${isActive('/ModifyUser') ? 'active' : ''}`}
                    onClick={handleUserSubmenuItemClick}
                  >
                    <span className="submenu-icon">
                      <i className="fa-solid fa-user-pen"></i>
                    </span>
                    <span className="submenu-text">Modify User</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/ModifyPermissions"
                    className={`d-flex align-items-center ${isActive('/ModifyPermissions') ? 'active' : ''}`}
                    onClick={handleUserSubmenuItemClick}
                  >
                    <span className="submenu-icon">
                      <i className="fa-solid fa-shield"></i>
                    </span>
                    <span className="submenu-text">Modify Screen Permissions</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/UserDetails"
                    className={`d-flex align-items-center ${isActive('/UserDetails') ? 'active' : ''}`}
                    onClick={handleUserSubmenuItemClick}
                  >
                    <span className="submenu-icon">
                      <i className="fa-solid fa-users-viewfinder"></i>
                    </span>
                    <span className="submenu-text">User Details</span>
                  </Link>
                </li>
              </ul>
            )}
          </li>
          <li className="nav-item logout-item">
            <div className="d-flex align-items-center button-s text-black" onClick={logout} style={{ cursor: 'pointer' }}>
              <span className="nav-icon">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 48 48"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M18 42H10C8.93913 42 7.92172 41.5786 7.17157 40.8284C6.42143 40.0783 6 39.0609 6 38V10C6 8.93913 6.42143 7.92172 7.17157 7.17157C7.92172 6.42143 8.93913 6 10 6H18M32 34L42 24M42 24L32 14M42 24H18"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="nav-item-text">Logout</span>
            </div>
          </li>
        </ul>
      </div>
    </aside>
  );
}

export default Sidebar;








