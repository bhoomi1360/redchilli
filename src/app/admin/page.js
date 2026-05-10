'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch('/api/admin/stats');
        
        if (res.status === 401) {
          router.push('/admin/login');
          return;
        }

        const data = await res.json();
        if (data.success) {
          setStats(data.data);
        }
      } catch (error) {
        console.error('Failed to fetch stats', error);
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, [router]);

  if (loading) return <div style={{ color: 'white' }}>Loading dashboard...</div>;
  if (!stats) return <div style={{ color: 'white' }}>Failed to load data.</div>;

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top', labels: { color: 'white' } },
    },
    scales: {
      y: { ticks: { color: '#888' }, grid: { color: '#333' } },
      x: { ticks: { color: '#888' }, grid: { color: '#333' } }
    }
  };

  const revenueData = {
    labels: stats.chartData.labels,
    datasets: [
      {
        label: 'Revenue (₹)',
        data: stats.chartData.revenue,
        borderColor: '#dc2626',
        backgroundColor: 'rgba(220, 38, 38, 0.5)',
        tension: 0.3,
      },
    ],
  };

  const ordersData = {
    labels: stats.chartData.labels,
    datasets: [
      {
        label: 'Number of Orders',
        data: stats.chartData.orders,
        backgroundColor: '#4ade80',
      },
    ],
  };

  const hourlyData = {
    labels: [...Array(24)].map((_, i) => {
      const ampm = i >= 12 ? 'PM' : 'AM';
      const h = i % 12 || 12;
      return `${h}${ampm}`;
    }),
    datasets: [
      {
        label: 'Orders by Hour',
        data: stats.hourlyDistribution || new Array(24).fill(0),
        backgroundColor: '#fbbf24',
        borderColor: '#b45309',
        borderWidth: 1,
      },
    ],
  };

  return (
    <div>
      <h1 style={{ color: 'var(--cream)', marginBottom: '24px', fontFamily: 'var(--font-heading)' }}>Dashboard Overview</h1>
      
      {/* Top Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '40px' }}>
        <div className="brutal-card" style={{ padding: '24px' }}>
          <p style={{ color: 'var(--gray-400)', fontSize: '0.9rem', marginBottom: '8px' }}>Revenue Today</p>
          <h2 style={{ color: 'var(--red-500)', fontSize: '2rem' }}>₹{stats.revenueToday}</h2>
        </div>
        <div className="brutal-card" style={{ padding: '24px' }}>
          <p style={{ color: 'var(--gray-400)', fontSize: '0.9rem', marginBottom: '8px' }}>Orders Today</p>
          <h2 style={{ color: 'white', fontSize: '2rem' }}>{stats.totalOrdersToday}</h2>
        </div>
        <div className="brutal-card" style={{ padding: '24px' }}>
          <p style={{ color: 'var(--gray-400)', fontSize: '0.9rem', marginBottom: '8px' }}>Pending Orders</p>
          <h2 style={{ color: '#facc15', fontSize: '2rem' }}>{stats.pendingOrders}</h2>
        </div>
        <div className="brutal-card" style={{ padding: '24px' }}>
          <p style={{ color: 'var(--gray-400)', fontSize: '0.9rem', marginBottom: '8px' }}>Pending Bookings</p>
          <h2 style={{ color: '#facc15', fontSize: '2rem' }}>{stats.pendingBookings}</h2>
        </div>
        <div className="brutal-card" style={{ padding: '24px', background: 'var(--gray-900)' }}>
          <p style={{ color: 'var(--gold)', fontSize: '0.9rem', marginBottom: '8px', fontWeight: 'bold' }}>Monthly Revenue</p>
          <h2 style={{ color: 'var(--cream)', fontSize: '2rem' }}>₹{stats.monthlyRevenue}</h2>
        </div>
        <div className="brutal-card" style={{ padding: '24px', background: 'var(--gray-900)' }}>
          <p style={{ color: 'var(--gold)', fontSize: '0.9rem', marginBottom: '8px', fontWeight: 'bold' }}>Peak Order Time ⏰</p>
          <h2 style={{ color: 'var(--cream)', fontSize: '1.2rem', marginTop: '10px' }}>{stats.peakOrderTime}</h2>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '24px' }}>
        {/* Charts */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px' }}>
          <div className="brutal-card" style={{ padding: '20px', height: '350px' }}>
            <h3 style={{ color: 'var(--cream)', marginBottom: '16px', fontSize: '1.1rem' }}>Revenue Trend (Last 7 Days)</h3>
            <div style={{ height: '280px' }}>
              <Line options={chartOptions} data={revenueData} />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            <div className="brutal-card" style={{ padding: '20px', height: '350px' }}>
              <h3 style={{ color: 'var(--cream)', marginBottom: '16px', fontSize: '1.1rem' }}>Orders Volume</h3>
              <div style={{ height: '280px' }}>
                <Bar options={chartOptions} data={ordersData} />
              </div>
            </div>
            <div className="brutal-card" style={{ padding: '20px', height: '350px' }}>
              <h3 style={{ color: 'var(--cream)', marginBottom: '16px', fontSize: '1.1rem' }}>Hourly Distribution</h3>
              <div style={{ height: '280px' }}>
                <Bar options={chartOptions} data={hourlyData} />
              </div>
            </div>
          </div>
        </div>

        {/* Top Selling Items */}
        <div className="brutal-card" style={{ padding: '24px', height: 'fit-content' }}>
          <h3 style={{ color: 'var(--cream)', marginBottom: '20px', fontSize: '1.2rem', borderBottom: '2px solid var(--gray-800)', paddingBottom: '10px' }}>🔥 Top Selling Items</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {stats.topItems && stats.topItems.length > 0 ? stats.topItems.map((item, i) => (
              <div key={item.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: 'var(--cream)', display: 'flex', gap: '10px' }}>
                  <span style={{ color: 'var(--gray-500)' }}>#{i + 1}</span> {item.name}
                </span>
                <span style={{ background: 'var(--red-600)', color: 'white', padding: '2px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                  {item.count} sold
                </span>
              </div>
            )) : <p style={{ color: 'var(--gray-500)' }}>No data yet</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
