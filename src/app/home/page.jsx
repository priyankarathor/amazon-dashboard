"use client";

import {
  Package,
  ShoppingCart,
  Clock,
  AlertTriangle,
  TrendingUp,
  ArrowUpRight,
  MoreVertical,
} from "lucide-react";
import { motion } from "framer-motion";

/* ================= DATA ================= */

const summary = {
  totalOrders: 245,
  pendingOrders: 12,
  deliveredOrders: 210,
  revenue: 120000,
  expenses: 74000,
  profit: 46000,
  inventory: 83,
  lowStock: 5,
};

const recentOrders = [
  { id: "ORD-001", product: "Wireless Mouse", amount: 499, status: "Delivered", time: "2 hrs ago" },
  { id: "ORD-002", product: "Keyboard", amount: 999, status: "Pending", time: "5 hrs ago" },
  { id: "ORD-003", product: "USB Cable", amount: 199, status: "Shipped", time: "1 day ago" },
];

const lowStockItems = [
  { name: "Gaming Keyboard", stock: 2, total: 50 },
  { name: "USB Adapter", stock: 1, total: 20 },
];

/* ================= MAIN DASHBOARD ================= */

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] px-4 pt-8 pb-8 sm:px-6 lg:px-10 font-sans text-slate-900">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Seller Overview</h1>
          <p className="text-slate-500">Welcome back! Here's what's happening today.</p>
        </div>

        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border rounded-lg text-sm font-medium shadow-sm hover:bg-gray-50 transition-colors">
            Download Report
          </button>

          <button className="px-4 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium shadow-md hover:bg-orange-600 transition-colors">
            Add Product
          </button>
        </div>
      </div>

      {/* TOP STATS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Orders" value={summary.totalOrders} icon={<ShoppingCart size={20} />} trend="+12%" color="blue" />
        <StatCard title="Pending" value={summary.pendingOrders} icon={<Clock size={20} />} trend="Action req." color="amber" />
        <StatCard title="Inventory" value={summary.inventory} icon={<Package size={20} />} trend="85% capacity" color="purple" />
        <StatCard title="Net Profit" value={`₹${summary.profit.toLocaleString()}`} icon={<TrendingUp size={20} />} trend="+4.5%" color="green" />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">

        {/* RECENT ORDERS */}
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">

            <div className="p-6 border-b border-slate-50 flex justify-between items-center">
              <h2 className="font-bold text-lg">Recent Orders</h2>
              <button className="text-sm text-orange-600 font-medium hover:underline">
                View all
              </button>
            </div>

            <div>
              {recentOrders.map((order, i) => (
                <div
                  key={order.id}
                  className={`flex items-center justify-between p-4 hover:bg-slate-50 transition-colors ${
                    i !== recentOrders.length - 1 ? "border-b border-slate-50" : ""
                  }`}
                >
                  <div className="flex items-center gap-4">

                    <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                      <Package size={18} />
                    </div>

                    <div>
                      <p className="font-semibold text-slate-800">{order.product}</p>
                      <p className="text-xs text-slate-400">
                        {order.id} • {order.time}
                      </p>
                    </div>

                  </div>

                  <div className="flex items-center gap-6">

                    <div className="text-right">
                      <p className="font-bold text-slate-900">₹{order.amount}</p>
                      <StatusBadge status={order.status} />
                    </div>

                    <button className="text-slate-300 hover:text-slate-600">
                      <MoreVertical size={18} />
                    </button>

                  </div>
                </div>
              ))}
            </div>

          </section>
        </div>

        {/* SIDEBAR */}
        <div className="space-y-8">

          {/* LOW STOCK */}
          <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">

            <div className="flex items-center gap-2 mb-6">
              <AlertTriangle className="text-amber-500" size={20} />
              <h2 className="font-bold text-lg">Inventory Alerts</h2>
            </div>

            <div className="space-y-5">
              {lowStockItems.map((item, index) => (
                <div key={index} className="space-y-2">

                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-slate-700">{item.name}</span>
                    <span className="text-red-500 font-bold">{item.stock} left</span>
                  </div>

                  <div className="w-full bg-slate-100 rounded-full h-1.5">
                    <div
                      className="bg-red-500 h-1.5 rounded-full"
                      style={{ width: `${(item.stock / item.total) * 100}%` }}
                    />
                  </div>

                </div>
              ))}
            </div>

          </section>

          {/* REVENUE */}
          <section className="bg-slate-900 rounded-2xl shadow-lg p-6 text-white">

            <h3 className="text-slate-400 text-sm font-medium mb-1">
              Total Revenue
            </h3>

            <p className="text-3xl font-bold mb-4">
              ₹{summary.revenue.toLocaleString()}
            </p>

            <div className="flex items-center gap-2 text-green-400 text-sm bg-green-400/10 w-fit px-2 py-1 rounded-md">
              <ArrowUpRight size={16} />
              <span>12.5% increase</span>
            </div>

          </section>

        </div>
      </div>
    </div>
  );
}

/* ================= COMPONENTS ================= */

function StatCard({ title, value, icon, trend, color }) {

  const colorMap = {
    blue: "bg-blue-50 text-blue-600",
    amber: "bg-amber-50 text-amber-600",
    green: "bg-emerald-50 text-emerald-600",
    purple: "bg-purple-50 text-purple-600",
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between min-h-[140px]"
    >
      <div className="flex justify-between items-start">

        <div className={`p-2.5 rounded-xl ${colorMap[color]}`}>
          {icon}
        </div>

        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50 px-2 py-1 rounded">
          {trend}
        </span>

      </div>

      <div>
        <p className="text-slate-500 text-sm font-medium mb-1">{title}</p>
        <p className="text-2xl font-bold text-slate-900">{value}</p>
      </div>

    </motion.div>
  );
}

function StatusBadge({ status }) {

  const styles = {
    Delivered: "bg-emerald-50 text-emerald-700 border-emerald-100",
    Pending: "bg-amber-50 text-amber-700 border-amber-100",
    Shipped: "bg-blue-50 text-blue-700 border-blue-100",
  };

  return (
    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${styles[status]}`}>
      {status}
    </span>
  );
}