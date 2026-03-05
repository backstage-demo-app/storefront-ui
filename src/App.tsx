import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { useState, useEffect, useCallback } from 'react';
import './App.css';

const GATEWAY_URL = 'http://localhost:8081/api/gateway';

interface Payment {
  id: number;
  method: string;
  amount: number;
  currency: string;
  status: string;
  orderId: string;
  customerId: string;
  createdAt: string;
  refundedAt?: string;
}

interface PaymentStats {
  totalPayments: number;
  completed: number;
  refunded: number;
  totalAmount: number;
  currency: string;
}

interface ServiceHealth {
  status: string;
  port?: number;
  url?: string;
  error?: string;
}

function Nav() {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="nav">
      <div className="nav-brand">
        <span className="nav-logo">&#9671;</span>
        <span>Storefront</span>
      </div>
      <div className="nav-links">
        <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>Dashboard</Link>
        <Link to="/payments" className={`nav-link ${isActive('/payments') ? 'active' : ''}`}>Payments</Link>
        <Link to="/health" className={`nav-link ${isActive('/health') ? 'active' : ''}`}>Services</Link>
      </div>
    </nav>
  );
}

function Dashboard() {
  const [stats, setStats] = useState<PaymentStats | null>(null);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchDashboard() {
      try {
        const res = await fetch(`${GATEWAY_URL}/dashboard`);
        const data = await res.json();
        setStats(data.paymentStats);
        setPayments(data.recentPayments?.payments || []);
      } catch (e: any) {
        setError('Could not reach gateway service: ' + e.message);
      } finally {
        setLoading(false);
      }
    }
    fetchDashboard();
  }, []);

  if (loading) return <div className="loading">Loading dashboard...</div>;
  if (error) return <div className="error-banner">{error}</div>;

  return (
    <div className="page">
      <h1 className="page-title">Dashboard</h1>
      <p className="page-subtitle">Real-time overview from gateway-service &rarr; payment-service</p>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{stats?.totalPayments ?? '—'}</div>
          <div className="stat-label">Total Payments</div>
        </div>
        <div className="stat-card accent">
          <div className="stat-value">${stats?.totalAmount?.toFixed(2) ?? '0.00'}</div>
          <div className="stat-label">Revenue</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats?.completed ?? 0}</div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-card warn">
          <div className="stat-value">{stats?.refunded ?? 0}</div>
          <div className="stat-label">Refunded</div>
        </div>
      </div>

      <div className="section">
        <h2>Recent Transactions</h2>
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Order</th>
              <th>Amount</th>
              <th>Method</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {payments.slice(0, 5).map((p) => (
              <tr key={p.id}>
                <td>#{p.id}</td>
                <td>{p.orderId}</td>
                <td>{p.currency} {p.amount.toFixed(2)}</td>
                <td><span className="badge">{p.method}</span></td>
                <td><span className={`status status-${p.status}`}>{p.status}</span></td>
                <td>{new Date(p.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Payments() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  const fetchPayments = useCallback(async () => {
    try {
      const res = await fetch(`${GATEWAY_URL}/payments?status=all`);
      const data = await res.json();
      setPayments(data.payments || []);
    } catch (e: any) {
      setError('Failed to load payments: ' + e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchPayments(); }, [fetchPayments]);

  const handleCreatePayment = async () => {
    setCreating(true);
    try {
      await fetch(`${GATEWAY_URL}/payments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          method: 'credit_card',
          amount: +(Math.random() * 200 + 10).toFixed(2),
          currency: 'USD',
          orderId: `order-${Date.now()}`,
          customerId: `customer-${Math.floor(Math.random() * 10) + 1}`,
        }),
      });
      await fetchPayments();
    } catch (e: any) {
      setError('Failed to create payment: ' + e.message);
    } finally {
      setCreating(false);
    }
  };

  const handleRefund = async (id: number) => {
    try {
      await fetch(`${GATEWAY_URL}/payments/${id}/refund`, { method: 'POST' });
      await fetchPayments();
    } catch (e: any) {
      setError('Failed to refund: ' + e.message);
    }
  };

  if (loading) return <div className="loading">Loading payments...</div>;
  if (error) return <div className="error-banner">{error}</div>;

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Payments</h1>
          <p className="page-subtitle">Manage payments via gateway-service</p>
        </div>
        <button className="btn btn-primary" onClick={handleCreatePayment} disabled={creating}>
          {creating ? 'Creating...' : '+ New Payment'}
        </button>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Order</th>
            <th>Customer</th>
            <th>Amount</th>
            <th>Method</th>
            <th>Status</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {payments.map((p) => (
            <tr key={p.id}>
              <td>#{p.id}</td>
              <td>{p.orderId}</td>
              <td>{p.customerId}</td>
              <td>{p.currency} {p.amount.toFixed(2)}</td>
              <td><span className="badge">{p.method}</span></td>
              <td><span className={`status status-${p.status}`}>{p.status}</span></td>
              <td>{new Date(p.createdAt).toLocaleString()}</td>
              <td>
                {p.status === 'completed' && (
                  <button className="btn btn-small btn-warn" onClick={() => handleRefund(p.id)}>
                    Refund
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ServicesHealth() {
  const [health, setHealth] = useState<Record<string, ServiceHealth>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHealth() {
      try {
        const res = await fetch(`${GATEWAY_URL}/services/health`);
        const data = await res.json();
        setHealth(data);
      } catch {
        setHealth({
          'storefront-ui': { status: 'UP', port: 3001 },
          'gateway-service': { status: 'DOWN', error: 'Cannot reach gateway' },
          'payment-service': { status: 'UNKNOWN' },
        });
      } finally {
        setLoading(false);
      }
    }
    fetchHealth();
  }, []);

  if (loading) return <div className="loading">Checking services...</div>;

  return (
    <div className="page">
      <h1 className="page-title">Service Health</h1>
      <p className="page-subtitle">Live status of the demo platform services</p>

      <div className="topology">
        <div className="topo-node topo-ui">
          <div className="topo-name">storefront-ui</div>
          <div className="topo-port">:3001</div>
          <div className="topo-role">Frontend</div>
          <span className="status status-UP">UP</span>
        </div>
        <div className="topo-arrow">&rarr; consumes gateway-api</div>
        <div className={`topo-node topo-gw ${health['gateway']?.status === 'UP' ? '' : 'topo-down'}`}>
          <div className="topo-name">gateway-service</div>
          <div className="topo-port">:8081</div>
          <div className="topo-role">API Gateway</div>
          <span className={`status status-${health['gateway']?.status || 'UP'}`}>
            {health['gateway']?.status || 'UP'}
          </span>
        </div>
        <div className="topo-arrow">&rarr; consumes payment-api</div>
        <div className={`topo-node topo-pay ${health['payment-service']?.status === 'UP' ? '' : 'topo-down'}`}>
          <div className="topo-name">payment-service</div>
          <div className="topo-port">:8080</div>
          <div className="topo-role">Payment Processing</div>
          <span className={`status status-${health['payment-service']?.status || 'UNKNOWN'}`}>
            {health['payment-service']?.status || 'UNKNOWN'}
          </span>
        </div>
      </div>

      <div className="section">
        <h2>Raw Health Data</h2>
        <pre className="code-block">{JSON.stringify(health, null, 2)}</pre>
      </div>
    </div>
  );
}

function App() {
  return (
    <>
      <Nav />
      <div className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/health" element={<ServicesHealth />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
