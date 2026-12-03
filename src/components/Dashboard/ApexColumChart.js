import React, { useEffect, useState } from "react";
import Chart from "react-apexcharts";
import { getRouterUrl } from "../configloader";

const TransactionChart = () => {
  const role_Id = localStorage.getItem("role_Id");
  const zoneId = localStorage.getItem("zoneId");
  const circleId = localStorage.getItem("circleId");
  const ssaId = localStorage.getItem("ssaId");

  const [chartData, setChartData] = useState([]);
  const [routerUrl, setRouterUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [range, setRange] = useState("lastDay");

  // Format date
  const formatDate = (date) => {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  };

  // Get date range
  const getDateRange = () => {
    const today = new Date();
    const toDate = formatDate(today);
    let fromDate = new Date();

    if (range === "last15") {
      fromDate.setDate(today.getDate() - 15);
    } else if (range === "lastMonth") {
      fromDate.setMonth(today.getMonth() - 1);
    }

    return { fromDate: formatDate(fromDate), toDate };
  };

  // Fetch router URL
  useEffect(() => {
    const fetchRouterUrl = async () => {
      try {
        const url = await getRouterUrl();
        setRouterUrl(url);
      } catch (err) {
        console.error("Error fetching router URL:", err);
      }
    };
    fetchRouterUrl();
  }, []);

  // Fetch chart data
  useEffect(() => {
    if (!routerUrl) return;

    const fetchData = async () => {
      setIsLoading(true);
      try {
        const { fromDate, toDate } = getDateRange();
        const bodyData = { fromDate, toDate };

        // Role-based filtering
        if (role_Id === "1") {
          bodyData.zoneId = Number(zoneId);
          bodyData.circleId = null;
          bodyData.ssaId = null;
        } else if (role_Id === "2") {
          bodyData.zoneId = Number(zoneId);
          bodyData.circleId = Number(circleId);
          bodyData.ssaId = null;
        } else if (role_Id === "3") {
          bodyData.zoneId = Number(zoneId);
          bodyData.circleId = Number(circleId);
          bodyData.ssaId = Number(ssaId);
        } else if (["4", "5", "6"].includes(role_Id)) {
          bodyData.zoneId = null;
          bodyData.circleId = null;
          bodyData.ssaId = null;
        }

        const res = await fetch(`${routerUrl}/ctopup-api-reports/dashboard`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(bodyData),
        });

        const json = await res.json();
        let data = (json.data || []).filter(
          (item) => item.type === "transaction"
        );

        // Transform data based on role
        if (role_Id === "1") {
          data = data.map((item) => ({
            name: item.circle || "Unknown",
            total_count: Number(item.total_count || 0),
            total_amount: Number(item.total_amount || 0),
          }));
        } else if (role_Id === "2" || role_Id === "3") {
          data = data.map((item) => ({
            name: item.ssa || "Unknown",
            total_count: Number(item.total_count || 0),
            total_amount: Number(item.total_amount || 0),
          }));
        } else if (["4", "5", "6"].includes(role_Id)) {
          const total_count = data.reduce(
            (sum, d) => sum + Number(d.total_count || 0),
            0
          );
          const total_amount = data.reduce(
            (sum, d) => sum + Number(d.total_amount || 0),
            0
          );
          data = [{ name: "TOTAL", total_count, total_amount }];
        }

        setChartData(data);
      } catch (err) {
        console.error("Error fetching chart data:", err);
        setChartData([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [routerUrl, role_Id, zoneId, circleId, ssaId, range]);

  // Prepare chart data
  const categories = chartData.map((i) => i.name);
  const totalCounts = chartData.map((i) => i.total_count);
  const totalAmounts = chartData.map((i) => i.total_amount);

  // Get chart title based on role
  const getChartTitle = () => {
    if (role_Id === "1") return "Transaction Analysis by Circle";
    if (role_Id === "2" || role_Id === "3") return "Transaction Analysis by SSA";
    return "Overall Transaction Analysis";
  };

  // Get X-axis label
  const getXAxisLabel = () => {
    if (role_Id === "1") return "Circle";
    if (role_Id === "2" || role_Id === "3") return "SSA";
    return "Total";
  };

  // Get range label for display
  const getRangeLabel = () => {
    switch(range) {
      case "lastDay": return "Last Day";
      case "last15": return "Last 15 Days";
      case "lastMonth": return "Last Month";
      default: return "Last Day";
    }
  };

  const series = [
    { 
      name: "Transaction Count", 
      data: totalCounts,
      color: "#6366F1" // Indigo
    },
    { 
      name: "Total Amount (₹)", 
      data: totalAmounts,
      color: "#10B981" // Emerald
    },
  ];

  // Calculate totals
  const totalTransactions = totalCounts.reduce((a, b) => a + b, 0);
  const totalAmount = totalAmounts.reduce((a, b) => a + b, 0);

  // Date range options
  const dateRanges = [
    { id: "lastDay", label: "Last Day" },
    { id: "last15", label: "Last 15 Days" },
    { id: "lastMonth", label: "Last Month" }
  ];

  return (
    <div style={styles.chartContainer}>
      {/* Header Section */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.mainTitle}>Transaction Count</h1>
          <p style={styles.subtitle}>{getChartTitle()}</p>
        </div>
        
        {/* Stats Cards */}
        <div style={styles.statsContainer}>
          <div style={styles.statCard}>
            <div style={{...styles.statIconContainer, backgroundColor: 'rgba(99, 102, 241, 0.1)'}}>
              <div style={{...styles.statIcon, color: '#6366F1'}}>📅</div>
            </div>
            <div>
              <div style={styles.statLabel}>Date Range</div>
              <div style={styles.statValue}>{getRangeLabel()}</div>
            </div>
          </div>
          
          <div style={styles.statCard}>
            <div style={{...styles.statIconContainer, backgroundColor: 'rgba(99, 102, 241, 0.1)'}}>
              <div style={{...styles.statIcon, color: '#6366F1'}}>📊</div>
            </div>
            <div>
              <div style={styles.statLabel}>Total Transactions</div>
              <div style={styles.statValue}>{totalTransactions.toLocaleString()}</div>
            </div>
          </div>
          
          <div style={styles.statCard}>
            <div style={{...styles.statIconContainer, backgroundColor: 'rgba(16, 185, 129, 0.1)'}}>
              <div style={{...styles.statIcon, color: '#10B981'}}>💰</div>
            </div>
            <div>
              <div style={styles.statLabel}>Total Amount</div>
              <div style={styles.statValue}>₹{totalAmount.toLocaleString()}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Chart Controls */}
      <div style={styles.controlsSection}>
        <div style={styles.dateRangeTabs}>
          {dateRanges.map(({ id, label }) => (
            <button
              key={id}
              style={{
                ...styles.rangeTab,
                ...(range === id ? styles.rangeTabActive : {})
              }}
              onClick={() => setRange(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Chart Area */}
      <div style={styles.chartArea}>
        <div style={styles.chartHeader}>
          <h3 style={styles.chartTitle}>Transaction Count vs Amount</h3>
          <div style={styles.legendContainer}>
            <div style={styles.legendItem}>
              <div style={{...styles.legendColor, backgroundColor: '#6366F1'}}></div>
              <span style={styles.legendText}>Transaction Count</span>
            </div>
            <div style={styles.legendItem}>
              <div style={{...styles.legendColor, backgroundColor: '#10B981'}}></div>
              <span style={styles.legendText}>Total Amount (₹)</span>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div style={styles.loadingContainer}>
            <div style={styles.spinner}></div>
            <p style={styles.loadingText}>Loading transaction data...</p>
          </div>
        ) : chartData.length > 0 ? (
          <div style={styles.chartWrapper}>
            <Chart
              options={getChartOptions(categories, getXAxisLabel())}
              series={series}
              type="bar"
              height={400}
              width="100%"
            />
          </div>
        ) : (
          <div style={styles.noDataContainer}>
            <div style={styles.noDataIcon}>📈</div>
            <h4 style={styles.noDataTitle}>No Transaction Data</h4>
            <p style={styles.noDataText}>No transaction data available for the selected period</p>
            <button 
              style={styles.refreshButton}
              onClick={() => window.location.reload()}
            >
              Refresh Data
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// Beautiful chart options function - ONLY CHANGED BAR WIDTH
const getChartOptions = (categories, xAxisLabel) => ({
  chart: {
    type: "bar",
    height: 400,
    toolbar: {
      show: true,
      tools: {
        download: true,
        selection: true,
        zoom: true,
        zoomin: true,
        zoomout: true,
        pan: true,
        reset: true
      }
    },
    animations: {
      enabled: true,
      easing: 'easeinout',
      speed: 800
    }
  },
  plotOptions: {
    bar: {
      horizontal: false,
      columnWidth: "40%", // <--- ONLY CHANGED THIS FROM "55%" TO "40%"
      borderRadius: 8,
      borderRadiusApplication: 'end',
    }
  },
  dataLabels: {
    enabled: false
  },
  stroke: {
    show: true,
    width: 2,
    colors: ['transparent']
  },
  xaxis: {
    categories,
    title: {
      text: xAxisLabel,
      style: {
        fontSize: '14px',
        fontWeight: 600,
        color: '#374151'
      }
    },
    labels: {
      style: {
        fontSize: '12px',
        colors: '#6B7280'
      },
      rotate: -45
    }
  },
  yaxis: [
    {
      title: {
        text: "Transaction Count",
        style: {
          fontSize: '14px',
          fontWeight: 600,
          color: '#6366F1'
        }
      },
      labels: {
        formatter: function (val) {
          return val.toLocaleString();
        },
        style: {
          colors: '#6B7280'
        }
      }
    },
    {
      opposite: true,
      title: {
        text: "Amount (₹)",
        style: {
          fontSize: '14px',
          fontWeight: 600,
          color: '#10B981'
        }
      },
      labels: {
        formatter: function (val) {
          return "₹" + val.toLocaleString();
        },
        style: {
          colors: '#6B7280'
        }
      }
    }
  ],
  fill: {
    opacity: 0.9,
    gradient: {
      shade: 'light',
      type: "vertical",
      shadeIntensity: 0.25,
      gradientToColors: undefined,
      inverseColors: true,
      opacityFrom: 0.85,
      opacityTo: 0.85,
      stops: [0, 100]
    }
  },
  tooltip: {
    y: {
      formatter: function (val, { seriesIndex }) {
        return seriesIndex === 0 
          ? val.toLocaleString() + " transactions"
          : "₹" + val.toLocaleString();
      }
    },
    shared: true,
    intersect: false,
    style: {
      fontSize: '12px'
    }
  },
  legend: {
    position: "top",
    horizontalAlign: "center",
    fontSize: "14px",
    fontWeight: 600,
    itemMargin: {
      horizontal: 20,
      vertical: 10
    }
  },
  grid: {
    borderColor: '#E5E7EB',
    strokeDashArray: 4,
    xaxis: {
      lines: {
        show: true
      }
    },
    yaxis: {
      lines: {
        show: true
      }
    }
  },
  responsive: [
    {
      breakpoint: 768,
      options: {
        plotOptions: {
          bar: {
            columnWidth: '60%'
          }
        }
      }
    }
  ],
  noData: {
    text: "No transaction data available",
    align: 'center',
    verticalAlign: 'middle',
    style: {
      color: '#6B7280',
      fontSize: '16px',
      fontFamily: 'inherit'
    }
  }
});

// Beautiful styles matching the FRC chart - NO CHANGES
const styles = {
  chartContainer: {
    background: 'white',
    borderRadius: '20px',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)',
    padding: '32px',
    margin: '24px auto',
    maxWidth: '1400px',
    width: '100%',
    border: '1px solid #F1F5F9'
  },
  header: {
    marginBottom: '32px'
  },
  mainTitle: {
    fontSize: '32px',
    fontWeight: '800',
    color: '#1F2937',
    margin: '0 0 8px 0',
    background: 'linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  },
  subtitle: {
    fontSize: '16px',
    color: '#6B7280',
    margin: '0 0 24px 0'
  },
  statsContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '20px'
  },
  statCard: {
    background: '#F8FAFC',
    borderRadius: '16px',
    padding: '24px',
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    border: '1px solid #E2E8F0',
    transition: 'all 0.3s ease',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.03)',
    cursor: 'pointer'
  },
  statCardHover: {
    transform: 'translateY(-5px)',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
  },
  statIconContainer: {
    width: '60px',
    height: '60px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  statIcon: {
    fontSize: '28px'
  },
  statLabel: {
    fontSize: '14px',
    color: '#64748B',
    fontWeight: '500',
    marginBottom: '6px'
  },
  statValue: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#1E293B'
  },
  controlsSection: {
    marginBottom: '32px',
    padding: '24px',
    background: 'linear-gradient(135deg, #F8FAFC 0%, #F1F5F9 100%)',
    borderRadius: '16px',
    border: '1px solid #E2E8F0'
  },
  dateRangeTabs: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap'
  },
  rangeTab: {
    padding: '14px 28px',
    border: '2px solid #E2E8F0',
    background: 'white',
    borderRadius: '12px',
    fontSize: '15px',
    fontWeight: '600',
    color: '#64748B',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    minWidth: '140px',
    textAlign: 'center'
  },
  rangeTabActive: {
    background: 'linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)',
    color: 'white',
    borderColor: '#6366F1',
    boxShadow: '0 4px 15px rgba(99, 102, 241, 0.25)'
  },
  chartArea: {
    background: '#FAFAFA',
    borderRadius: '16px',
    padding: '28px',
    border: '1px solid #F1F5F9'
  },
  chartHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
    flexWrap: 'wrap',
    gap: '20px'
  },
  chartTitle: {
    fontSize: '20px',
    fontWeight: '700',
    color: '#1F2937',
    margin: '0'
  },
  chartWrapper: {
    width: '100%',
    overflowX: 'auto'
  },
  legendContainer: {
    display: 'flex',
    gap: '24px',
    flexWrap: 'wrap'
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  legendColor: {
    width: '16px',
    height: '16px',
    borderRadius: '4px'
  },
  legendText: {
    fontSize: '14px',
    color: '#64748B',
    fontWeight: '500'
  },
  loadingContainer: {
    textAlign: 'center',
    padding: '80px 20px'
  },
  spinner: {
    border: '5px solid #F1F5F9',
    borderTop: '5px solid #6366F1',
    borderRadius: '50%',
    width: '70px',
    height: '70px',
    animation: 'spin 1s linear infinite',
    margin: '0 auto 24px'
  },
  loadingText: {
    color: '#64748B',
    fontSize: '16px',
    margin: '0'
  },
  noDataContainer: {
    textAlign: 'center',
    padding: '80px 20px',
    color: '#64748B'
  },
  noDataIcon: {
    fontSize: '72px',
    marginBottom: '24px',
    opacity: '0.2'
  },
  noDataTitle: {
    margin: '0 0 12px 0',
    color: '#475569',
    fontSize: '22px',
    fontWeight: '600'
  },
  noDataText: {
    margin: '0 0 24px 0',
    fontSize: '16px',
    color: '#64748B'
  },
  refreshButton: {
    padding: '12px 32px',
    background: 'linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(99, 102, 241, 0.25)'
  }
};

export default TransactionChart;