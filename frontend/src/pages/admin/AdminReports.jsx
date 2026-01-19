import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  Loader2,
  TrendingUp,
  DollarSign,
  FileText,
  Users,
  Calendar,
  Download,
} from 'lucide-react';

export default function AdminReports() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    applications: {
      total: 0,
      pending: 0,
      approved: 0,
      completed: 0,
      recent_30_days: 0,
      by_service: [],
    },
    payments: {
      total_payments: 0,
      total_revenue: 0,
      pending_payments: 0,
      failed_payments: 0,
      monthly_revenue: [],
    },
  });

  const COLORS = ['#0099CC', '#00BCD4', '#4CAF50', '#FFC107', '#FF5722', '#9C27B0'];

  useEffect(() => {
    fetchStatistics();
  }, []);

  const fetchStatistics = async () => {
    try {
      setLoading(true);
      const [appResponse, paymentResponse] = await Promise.all([
        axios.get('/api/applications/statistics/'),
        axios.get('/api/payments/statistics/'),
      ]);

      setStats({
        applications: appResponse.data,
        payments: paymentResponse.data,
      });
    } catch (err) {
      console.error('Error fetching statistics:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#0099CC]" />
      </div>
    );
  }

  const statusData = [
    { name: 'Pending', value: stats.applications.pending, color: '#FFC107' },
    { name: 'Approved', value: stats.applications.approved, color: '#0099CC' },
    { name: 'Completed', value: stats.applications.completed, color: '#4CAF50' },
  ].filter(item => item.value > 0);

  return (
    <div className="min-h-screen py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Reports & Analytics</h1>
            <p className="text-lg text-gray-600">
              Track performance and business metrics
            </p>
          </div>
          <button className="px-6 py-3 bg-[#0099CC] text-white rounded-lg font-semibold hover:bg-[#0088BB] transition-colors flex items-center gap-2">
            <Download className="w-5 h-5" />
            Export Report
          </button>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6" />
              </div>
              <TrendingUp className="w-6 h-6 opacity-80" />
            </div>
            <div className="text-3xl font-bold mb-1">{stats.applications.total}</div>
            <div className="text-blue-100">Total Applications</div>
            <div className="mt-2 text-sm text-blue-100">
              {stats.applications.recent_30_days} in last 30 days
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6" />
              </div>
              <TrendingUp className="w-6 h-6 opacity-80" />
            </div>
            <div className="text-3xl font-bold mb-1">
              {formatCurrency(stats.payments.total_revenue)}
            </div>
            <div className="text-green-100">Total Revenue</div>
            <div className="mt-2 text-sm text-green-100">
              {stats.payments.total_payments} completed payments
            </div>
          </div>

          <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6" />
              </div>
              <FileText className="w-6 h-6 opacity-80" />
            </div>
            <div className="text-3xl font-bold mb-1">{stats.applications.pending}</div>
            <div className="text-yellow-100">Pending Review</div>
            <div className="mt-2 text-sm text-yellow-100">
              Requires attention
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
              <TrendingUp className="w-6 h-6 opacity-80" />
            </div>
            <div className="text-3xl font-bold mb-1">{stats.applications.completed}</div>
            <div className="text-purple-100">Completed Services</div>
            <div className="mt-2 text-sm text-purple-100">
              Successfully delivered
            </div>
          </div>
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Applications by Service */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Applications by Service</h3>
            {stats.applications.by_service.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={stats.applications.by_service}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis
                    dataKey="service__name"
                    tick={{ fontSize: 12 }}
                    angle={-45}
                    textAnchor="end"
                    height={100}
                  />
                  <YAxis />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar dataKey="count" fill="#0099CC" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-gray-400">
                No data available
              </div>
            )}
          </div>

          {/* Application Status Distribution */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Status Distribution</h3>
            {statusData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-gray-400">
                No data available
              </div>
            )}
          </div>
        </div>

        {/* Revenue Trend */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Revenue Trend (Last 6 Months)</h3>
          {stats.payments.monthly_revenue.length > 0 ? (
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={stats.payments.monthly_revenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                  }}
                  formatter={(value) => formatCurrency(value)}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#0099CC"
                  strokeWidth={3}
                  dot={{ fill: '#0099CC', r: 6 }}
                  activeDot={{ r: 8 }}
                  name="Revenue"
                />
                <Line
                  type="monotone"
                  dataKey="count"
                  stroke="#4CAF50"
                  strokeWidth={3}
                  dot={{ fill: '#4CAF50', r: 6 }}
                  name="Transactions"
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[350px] flex items-center justify-center text-gray-400">
              No revenue data available
            </div>
          )}
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-md p-6">
            <h4 className="text-sm font-medium text-gray-600 mb-2">Average Revenue per Transaction</h4>
            <div className="text-2xl font-bold text-gray-900">
              {stats.payments.total_payments > 0
                ? formatCurrency(stats.payments.total_revenue / stats.payments.total_payments)
                : '$0.00'}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h4 className="text-sm font-medium text-gray-600 mb-2">Pending Payments</h4>
            <div className="text-2xl font-bold text-yellow-600">
              {stats.payments.pending_payments}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h4 className="text-sm font-medium text-gray-600 mb-2">Failed Payments</h4>
            <div className="text-2xl font-bold text-red-600">
              {stats.payments.failed_payments}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}