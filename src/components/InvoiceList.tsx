import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const InvoiceList: React.FC = () => {
  const [filter, setFilter] = useState('all');

  const invoices = [
    { 
      id: 'INV-2024-1247', 
      supplier: 'Orange C?te d\'Ivoire', 
      amount: '45,680 FCFA', 
      date: '2024-11-02', 
      status: 'validated', 
      type: 'vente',
      category: 'T?l?communications'
    },
    { 
      id: 'INV-2024-1246', 
      supplier: 'MTN S?n?gal', 
      amount: '123,450 FCFA', 
      date: '2024-11-01', 
      status: 'pending', 
      type: 'achat',
      category: 'Services'
    },
    { 
      id: 'INV-2024-1245', 
      supplier: 'CFAO Motors', 
      amount: '890,000 FCFA', 
      date: '2024-10-30', 
      status: 'validated', 
      type: 'achat',
      category: '?quipement'
    },
    { 
      id: 'INV-2024-1244', 
      supplier: 'Total Energies', 
      amount: '67,300 FCFA', 
      date: '2024-10-29', 
      status: 'pending', 
      type: 'note',
      category: 'Carburant'
    },
    { 
      id: 'INV-2024-1243', 
      supplier: 'Ecobank', 
      amount: '12,500 FCFA', 
      date: '2024-10-28', 
      status: 'rejected', 
      type: 'bancaire',
      category: 'Frais bancaires'
    },
  ];

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'validated':
        return { label: 'Valid?e', color: 'bg-green-100 text-green-700', icon: '?' };
      case 'pending':
        return { label: 'En attente', color: 'bg-orange-100 text-orange-700', icon: '?' };
      case 'rejected':
        return { label: 'Rejet?e', color: 'bg-red-100 text-red-700', icon: '?' };
      default:
        return { label: 'Inconnue', color: 'bg-gray-100 text-gray-700', icon: '?' };
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'vente':
        return 'bg-green-500';
      case 'achat':
        return 'bg-blue-500';
      case 'note':
        return 'bg-orange-500';
      case 'bancaire':
        return 'bg-purple-500';
      default:
        return 'bg-gray-500';
    }
  };

  const filteredInvoices = filter === 'all' 
    ? invoices 
    : invoices.filter(inv => inv.status === filter);

  return (
    <motion.div
      className="bg-white rounded-2xl shadow-lg shadow-blue-100/50 p-6 border border-slate-100"
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(59, 130, 246, 0.15)' }}
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h3 className="text-xl font-bold text-slate-800">Factures r?centes</h3>
        
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
          {[
            { id: 'all', label: 'Toutes' },
            { id: 'validated', label: 'Valid?es' },
            { id: 'pending', label: 'En attente' },
            { id: 'rejected', label: 'Rejet?es' },
          ].map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all whitespace-nowrap ${
                filter === tab.id
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {tab.label}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="space-y-3 overflow-x-auto">
        <AnimatePresence mode="popLayout">
          {filteredInvoices.map((invoice, index) => {
            const statusConfig = getStatusConfig(invoice.status);
            return (
              <motion.div
                key={invoice.id}
                className="group relative bg-slate-50 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 rounded-xl p-4 cursor-pointer border border-slate-200 hover:border-blue-200 transition-all"
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 50, opacity: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ x: 5, scale: 1.01 }}
                layout
              >
                {/* Type indicator */}
                <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${getTypeColor(invoice.type)} rounded-l-xl`}></div>

                <div className="flex flex-col md:flex-row md:items-center gap-4 ml-3">
                  
                  {/* Left Section */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-bold text-slate-800 text-sm md:text-base">{invoice.id}</h4>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusConfig.color} flex items-center gap-1`}>
                        <span>{statusConfig.icon}</span>
                        <span className="hidden sm:inline">{statusConfig.label}</span>
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs md:text-sm text-slate-600">
                      <div className="flex items-center gap-1.5">
                        <span className="text-slate-400">??</span>
                        <span className="font-medium">{invoice.supplier}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-slate-400">??</span>
                        <span>{new Date(invoice.date).toLocaleDateString('fr-FR')}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-slate-400">???</span>
                        <span>{invoice.category}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Section */}
                  <div className="flex items-center justify-between md:justify-end gap-4">
                    <div className="text-right">
                      <p className="text-lg md:text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                        {invoice.amount}
                      </p>
                    </div>
                    
                    <motion.button
                      className="p-2.5 rounded-xl bg-white group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-indigo-600 text-slate-600 group-hover:text-white transition-all shadow-sm hover:shadow-md"
                      whileHover={{ scale: 1.1, rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <motion.button
        className="w-full mt-6 py-3 border-2 border-dashed border-slate-300 rounded-xl text-slate-600 font-semibold hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        Voir toutes les factures
      </motion.button>
    </motion.div>
  );
};

export default InvoiceList;
