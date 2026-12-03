import React, { useEffect, useState, useCallback } from 'react';

const DenominationWise = () => {
  const [activeTab, setActiveTab] = useState('count');
  const [selectedPeriod, setSelectedPeriod] = useState('Last Year');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const periodMapping = {
    Today: 'daily',
    'Last Week': 'weekly',
    'Last Month': 'monthly',
    'Last Year': 'yearly'
  };

  const fetchData = useCallback(async () => {
    setLoading(true);
    const hrmsId = localStorage.getItem('hrmsId');

    try {
      const response = await fetch(
        'https://reportsgui.pyrogroup.com/ctopup-reporting-api/app-reports/denominationDashboard',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            time: periodMapping[selectedPeriod],
            type: activeTab,
            hrmsid: hrmsId
          })
        }
      );

      const result = await response.json();
      const rawData = result?.denominationWise || [];

      const formattedData = rawData.map(item => ({
        name: item.denomination || '0',
        value: activeTab === 'count' 
          ? parseInt(item.count || 0, 10) 
          : parseFloat(item.amount || 0)
      }));

      setData(formattedData);
    } catch (err) {
      console.error("Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  }, [selectedPeriod, activeTab]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const maxValue = Math.max(...data.map(d => d.value), 1);

  return (
      <div className='mt-5' style={styles.pageWrapper}>

      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">

   
<div>
  <h3 className="fw-bold text-dark m-0">Total Recharge Perfommance</h3>
  <p className="text-muted small m-0">
    Real-time recharge and revenue metrics
  </p>
</div>

<div className="bg-white p-1 rounded-pill shadow-sm border d-flex">
  {Object.keys(periodMapping).map((period) => (
    <button
      key={period}
      className={`btn btn-sm rounded-pill px-3 border-0 transition-all ${
        selectedPeriod === period
          ? "fw-bold text-white shadow-sm"
          : "text-muted"
      }`}
      onClick={() => setSelectedPeriod(period)}
      style={{
        backgroundColor:
          selectedPeriod === period ? "#F26522" : "transparent",
      }}
    >
      {period}
    </button>
  ))}
</div>
   </div>
    <div className='mt-5' style={styles.container}>
      <h3 style={styles.title}>Denomination Wise Count</h3>
      
      

      {/* Period Filter */}
      {/* <div style={styles.filterRow}>
        {Object.keys(periodMapping).map((period) => (
          <button
            key={period}
            onClick={() => setSelectedPeriod(period)}
            style={{ ...styles.filterBtn, ...(selectedPeriod === period ? styles.activeFilter : {}) }}
          >
            {period}
          </button>
        ))}
      </div> */}

      {/* Bar Chart List */}
      <div className='card' style={styles.chartScrollArea}>
        {loading ? (
          <div style={styles.statusText}>Loading...</div>
        ) : data.length > 0 ? (
          data.map((item, index) => {
            const barWidth = `${(item.value / maxValue) * 100}%`;
            return (
              <div key={index} style={styles.barWrapper}>
                <div style={styles.labelRow}>
                  <span style={styles.denomLabel}>Denom: {item.name}</span>
                  <span style={styles.valueLabel}>
                    {activeTab === 'revenue' 
                      ? `₹${item.value.toLocaleString(undefined, { minimumFractionDigits: 2 })}` 
                      : item.value.toLocaleString()}
                  </span>
                </div>
                <div style={styles.track}>
                  <div 
                    style={{ 
                      ...styles.fill, 
                      width: barWidth,
                      background: activeTab === 'count' 
                        ? 'linear-gradient(90deg, #F26522, #FF9E67)' 
                        : 'linear-gradient(90deg, #27ae60, #2ecc71)' 
                    }} 
                  />
                </div>
              </div>
            );
          })
        ) : (
          <div style={styles.noData}>No data available for this selection</div>
        )}
      </div>
    </div>
       </div>
  );
};

const styles = {
  container: {
    background: '#ffffff85',
    padding: '24px',
    borderRadius: '16px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
    width: '100%',
    // maxWidth: '1200px',
    marginTop:"20px",
    fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    height:"1137px"
  },
    pageWrapper: {
    padding: '38px 7px',
    minHeight: '1300px',
    backgroundColor: '#f4f7fe',
    fontFamily: "'Inter', system-ui, sans-serif"
  },
    filterContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '12px',
    marginBottom: '-10px'
  },
  title: {
    fontSize: '22px',
    fontWeight: '800',
    color: '#1E293B',
    margin: 0
  },
  toggleWrapper: {
    display: 'flex',
    background: '#F5F5F7',
    borderRadius: '12px',
    padding: '4px',
    marginBottom: '20px'
  },
  toggleBtn: {
    flex: 1,
    padding: '10px',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
    background: 'transparent',
    color: '#666',
    transition: 'all 0.2s ease'
  },
  activeBtn: {
    background: '#ffffff',
    color: '#F26522',
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
  },
  // filterRow: {
  //   display: 'flex',
  //   gap: '8px',
  //   marginBottom: '24px'
  // },
  filterBtn: {
    padding: '10px 24px',
    borderRadius: '12px',
    border: '1px solid #E2E8F0',
    background: '#fff',
    color: '#64748B',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
  },
  activeFilter: {
    background: '#F26522',
    color: '#fff',
    borderColor: '#F26522'
  },
  chartScrollArea: {
padding:'20px',
    maxHeight: '1040px',
    overflowY: 'auto',
    paddingRight: '10px',
    border:'none'
  },
  barWrapper: {
    marginBottom: '18px'
  },
  labelRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '6px',
    fontSize: '14px'
  },
  denomLabel: {
    color: '#444',
    fontWeight: '500'
  },
  valueLabel: {
    color: '#222',
    fontWeight: '700'
  },
  track: {
    width: '100%',
    height: '14px', // Made bars much thicker
    background: '#F0F0F0',
    borderRadius: '7px',
    overflow: 'hidden'
  },
  fill: {
    height: '100%',
    borderRadius: '7px',
    transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
  },
  statusText: { textAlign: 'center', padding: '40px', color: '#999' },
  noData: { textAlign: 'center', padding: '40px', color: '#999', fontSize: '14px' }
};

export default DenominationWise;