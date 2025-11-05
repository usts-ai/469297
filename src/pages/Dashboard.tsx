import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import StatsCard from '../components/StatsCard';
import InvoiceList from '../components/InvoiceList';

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');

  const statsData = [
    { title: 'Factures trait?es', value: '1,247', change: '+12.5%', positive: true, icon: '??' },
    { title: 'Montant HT', value: '847,950 FCFA', change: '+8.2%', positive: true, icon: '??' },
    { title: 'TVA collect?e', value: '152,031 FCFA', change: '+8.2%', positive: true, icon: '??' },
    { title: 'En attente', value: '23', change: '-15.3%', positive: true, icon: '?' },
  ];

  const revenueData = [
    { mois: 'Jan', montant: 65000, tva: 11700 },
    { mois: 'F?v', montant: 78000, tva: 14040 },
    { mois: 'Mar', montant: 92000, tva: 16560 },
    { mois: 'Avr', montant: 85000, tva: 15300 },
    { mois: 'Mai', montant: 98000, tva: 17640 },
    { mois: 'Juin', montant: 110000, tva: 19800 },
  ];

  const invoicesByType = [
    { name: 'Achats', value: 450, color: '#3B82F6' },
    { name: 'Ventes', value: 520, color: '#10B981' },
    { name: 'Notes de frais', value: 177, color: '#F59E0B' },
    { name: 'Bancaire', value: 100, color: '#8B5CF6' },
  ];

  const recentActivities = [
    { id: 1, type: 'upload', desc: 'Nouvelle facture t?l?charg?e', time: 'Il y a 2 min', color: 'bg-blue-500' },
    { id: 2, type: 'validation', desc: '?criture comptable valid?e', time: 'Il y a 15 min', color: 'bg-green-500' },
    { id: 3, type: 'alert', desc: 'R?gle fournisseur mise ? jour', time: 'Il y a 1 heure', color: 'bg-orange-500' },
    { id: 4, type: 'export', desc: 'Export comptable g?n?r?', time: 'Il y a 2 heures', color: 'bg-purple-500' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Header setSidebarOpen={setSidebarOpen} sidebarOpen={sidebarOpen} />
      
      <div className="flex">
        <Sidebar isOpen={sidebarOpen} activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <motion.main 
          className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-0 lg:ml-64' : 'ml-0'}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="p-4 md:p-8 pt-24 md:pt-28">
            
            {/* Hero Section */}
            <motion.div 
              className="mb-8"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
                Tableau de bord SEKA
              </h1>
              <p className="text-slate-600 text-sm md:text-base">
                Automatisation comptable intelligente pour l&apos;Afrique de l&apos;Ouest
              </p>
            </motion.div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
              {statsData.map((stat, index) => (
                <StatsCard key={index} {...stat} index={index} />
              ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              
              {/* Revenue Chart */}
              <motion.div 
                className="lg:col-span-2 bg-white rounded-2xl shadow-lg shadow-blue-100/50 p-6 border border-slate-100"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(59, 130, 246, 0.15)' }}
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                  <h3 className="text-xl font-bold text-slate-800">?volution du chiffre d&apos;affaires</h3>
                  <div className="flex gap-4 mt-3 md:mt-0">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                      <span className="text-sm text-slate-600">Montant HT</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
                      <span className="text-sm text-slate-600">TVA</span>
                    </div>
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={280}>
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="colorMontant" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorTva" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="mois" stroke="#64748b" style={{ fontSize: '12px' }} />
                    <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: 'none', 
                        borderRadius: '12px', 
                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)' 
                      }} 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="montant" 
                      stroke="#3B82F6" 
                      strokeWidth={3}
                      fillOpacity={1} 
                      fill="url(#colorMontant)" 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="tva" 
                      stroke="#6366F1" 
                      strokeWidth={3}
                      fillOpacity={1} 
                      fill="url(#colorTva)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </motion.div>

              {/* Pie Chart */}
              <motion.div 
                className="bg-white rounded-2xl shadow-lg shadow-blue-100/50 p-6 border border-slate-100"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(59, 130, 246, 0.15)' }}
              >
                <h3 className="text-xl font-bold text-slate-800 mb-6">R?partition des factures</h3>
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={invoicesByType}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {invoicesByType.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: 'none', 
                        borderRadius: '12px', 
                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)' 
                      }} 
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {invoicesByType.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                        <span className="text-sm text-slate-600">{item.name}</span>
                      </div>
                      <span className="text-sm font-semibold text-slate-800">{item.value}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Invoice List */}
              <div className="lg:col-span-2">
                <InvoiceList />
              </div>

              {/* Recent Activity */}
              <motion.div 
                className="bg-white rounded-2xl shadow-lg shadow-blue-100/50 p-6 border border-slate-100"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(59, 130, 246, 0.15)' }}
              >
                <h3 className="text-xl font-bold text-slate-800 mb-6">Activit? r?cente</h3>
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <motion.div 
                      key={activity.id}
                      className="flex items-start gap-4 group cursor-pointer"
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                      whileHover={{ x: 5 }}
                    >
                      <div className={`${activity.color} w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0 group-hover:scale-110 transition-transform`}>
                        {activity.type === 'upload' && '??'}
                        {activity.type === 'validation' && '?'}
                        {activity.type === 'alert' && '??'}
                        {activity.type === 'export' && '??'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-800 group-hover:text-blue-600 transition-colors">
                          {activity.desc}
                        </p>
                        <p className="text-xs text-slate-500 mt-1">{activity.time}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
                <motion.button
                  className="w-full mt-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Voir toute l&apos;activit?
                </motion.button>
              </motion.div>
            </div>

          </div>
        </motion.main>
      </div>
    </div>
  );
};

export default Dashboard;
