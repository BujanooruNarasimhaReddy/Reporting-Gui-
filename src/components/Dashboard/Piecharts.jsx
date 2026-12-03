import React, { useEffect, useState, useCallback } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Label,
  LabelList
} from 'recharts';

// More sophisticated color palette
const COLORS = [
  '#FF7A00', '#2EC4B6', '#20A4F3', '#FF3366', '#7067CF', 
  '#CBFF4D', '#011627', '#F18701', '#99E1D9'
];

const DashboardWithFilters = () => {
  const [data, setData] = useState([]);
  const [selectedPeriod, setSelectedPeriod] = useState('Last Year');
  const [loading, setLoading] = useState(false);
  const [hasData, setHasData] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);

  const periodMapping = {
    'Today': 'daily',
    'Last Week': 'weekly',
    'Last Month': 'monthly',
    'Last Year': 'yearly'
  };

  const fetchData = useCallback(async () => {
    setLoading(true);
    const HrmsId = localStorage.getItem('hrmsId');
    try {
      const response = await fetch(
        'https://reportsgui.pyrogroup.com/ctopup-reporting-api/app-reports/categoryWiseSalesDashboard',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            time: periodMapping[selectedPeriod],
            hrmsid: HrmsId
          })
        }
      );

      const result = await response.json();
      const chartData = result.categoryData
        ?.map(item => ({
          name: item.category || 'Unknown',
          value: parseFloat(item.amount || 0)
        }))
        .sort((a, b) => b.value - a.value) || [];
      
      setHasData(chartData.length > 0);
      setData(chartData);
    } catch (error) {
      console.error('API Error:', error);
    } finally {
      setLoading(false);
    }
  }, [selectedPeriod]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className='mt-5' style={styles.pageWrapper}>
      {/* Navigation Filter Area */}
      <div style={styles.filterContainer}>
        {Object.keys(periodMapping).map((period) => (
          <button
            key={period}
            onClick={() => setSelectedPeriod(period)}
            style={{
              ...styles.filterBtn,
              ...(selectedPeriod === period ? styles.activeFilter : {})
            }}
          >
            {period}
          </button>
        ))}
      </div>

      {/* Main Card */}
      <div style={styles.glassCard}>
        <div style={styles.cardHeader}>
          <h2 style={styles.title}>Category-wise Distribution</h2>
          {/* <div style={styles.badge}>Live Data</div> */}
        </div>

        {loading ? (
          <div style={styles.loadingContainer}>
            <div className="spinner"></div>
            <p>Gathering Insights...</p>
          </div>
        ) : hasData ? (
          <div style={styles.contentLayout}>
            {/* Chart Area */}
            <div style={styles.chartArea}>
              <ResponsiveContainer width="100%" height={400}>
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={130}
                    paddingAngle={5}
                    dataKey="value"
                    onMouseEnter={(_, index) => setActiveIndex(index)}
                    onMouseLeave={() => setActiveIndex(null)}
                    animationBegin={0}
                    animationDuration={1200}
                  >
                    <Label
                      value={`₹${(total / 1000000).toFixed(1)}M`}
                      position="center"
                      style={styles.centerLabel}
                    />
                    {data.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                        stroke={activeIndex === index ? '#fff' : 'none'}
                        strokeWidth={4}
                        style={{
                          filter: activeIndex === index ? `drop-shadow(0 0 8px ${COLORS[index % COLORS.length]})` : 'none',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease'
                        }}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Legend Area */}
            <div style={styles.legendContainer}>
              <div style={styles.legendHeader}>
                <span>Category</span>
                <span>Value</span>
              </div>
              <div style={styles.scrollArea}>
                {data.map((item, index) => (
                  <div 
                    key={index} 
                    style={{
                      ...styles.legendItem,
                      opacity: activeIndex === null || activeIndex === index ? 1 : 0.4
                    }}
                    onMouseEnter={() => setActiveIndex(index)}
                    onMouseLeave={() => setActiveIndex(null)}
                  >
                    <div style={styles.legendLabel}>
                      <span style={{ ...styles.dot, backgroundColor: COLORS[index % COLORS.length] }} />
                      <span style={styles.itemName}>{item.name}</span>
                    </div>
                    <span style={styles.itemValue}>₹{item.value.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div style={styles.noDataState}>
            <div style={{ fontSize: '60px' }}>📁</div>
            <h3 style={{ margin: '10px 0' }}>No Data Found</h3>
            <p style={{ color: '#888' }}>Try adjusting your time range filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Tooltip Component
const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div style={styles.tooltip}>
        <p style={{ margin: 0, fontWeight: 'bold' }}>{payload[0].name}</p>
        <p style={{ margin: 0, color: '#F26522' }}>₹{payload[0].value.toLocaleString()}</p>
      </div>
    );
  }
  return null;
};

// Styles
const styles = {
  pageWrapper: {
    padding: '40px 20px',
    minHeight: '75vh',
    backgroundColor: '#F8FAFC',
    fontFamily: "'Inter', system-ui, sans-serif"
  },
  filterContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '12px',
    marginBottom: '30px'
  },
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
    borderColor: '#F26522',
    boxShadow: '0 4px 12px rgba(242, 101, 34, 0.3)',
    transform: 'translateY(-2px)'
  },
  glassCard: {
    maxWidth: '1000px',
    margin: '0 auto',
    background: '#fff',
    borderRadius: '24px',
    padding: '32px',
    boxShadow: '0 20px 50px rgba(0,0,0,0.04)',
    border: '1px solid #F1F5F9'
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px'
  },
  title: {
    fontSize: '22px',
    fontWeight: '800',
    color: '#1E293B',
    margin: 0
  },
  badge: {
    padding: '4px 12px',
    background: '#F0FDF4',
    color: '#16A34A',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: 'bold',
    textTransform: 'uppercase'
  },
  contentLayout: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '40px',
    alignItems: 'center'
  },
  chartArea: {
    flex: '1.2',
    minWidth: '300px'
  },
  legendContainer: {
    flex: '1',
    minWidth: '300px'
  },
  legendHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    paddingBottom: '12px',
    borderBottom: '1px solid #F1F5F9',
    fontSize: '12px',
    color: '#94A3B8',
    textTransform: 'uppercase',
    letterSpacing: '0.05em'
  },
  scrollArea: {
    maxHeight: '350px',
    overflowY: 'auto',
    marginTop: '10px',
    paddingRight: '10px'
  },
  legendItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 8px',
    borderRadius: '8px',
    transition: 'all 0.2s ease',
    cursor: 'pointer'
  },
  legendLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  dot: {
    width: '10px',
    height: '10px',
    borderRadius: '50%'
  },
  itemName: {
    fontSize: '14px',
    color: '#475569',
    fontWeight: '500'
  },
  itemValue: {
    fontSize: '14px',
    color: '#1E293B',
    fontWeight: '700'
  },
  centerLabel: {
    fontSize: '24px',
    fontWeight: '900',
    fill: '#1E293B'
  },
  tooltip: {
    background: '#1E293B',
    color: '#fff',
    padding: '12px',
    borderRadius: '8px',
    fontSize: '12px',
    boxShadow: '0 10px 15px rgba(0,0,0,0.1)'
  },
  loadingContainer: {
    height: '400px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    color: '#64748B'
  },
  noDataState: {
    height: '400px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center'
  }
};

export default DashboardWithFilters;