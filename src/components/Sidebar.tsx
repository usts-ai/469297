import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SidebarProps {
  isOpen: boolean;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Tableau de bord', icon: '??' },
    { id: 'invoices', label: 'Factures', icon: '??', badge: '23' },
    { id: 'accounting', label: '?critures comptables', icon: '??' },
    { id: 'suppliers', label: 'Fournisseurs', icon: '??' },
    { id: 'reports', label: 'Rapports', icon: '??' },
    { id: 'settings', label: 'R?gles & Param?tres', icon: '??' },
    { id: 'export', label: 'Export comptable', icon: '??' },
  ];

  return (
    <>
      {/* Overlay pour mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-black/30 z-40 lg:hidden backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {}}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        className={`fixed left-0 top-0 h-full bg-white border-r border-slate-200 shadow-xl z-40 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
        initial={{ x: -300 }}
        animate={{ x: isOpen ? 0 : -300 }}
        transition={{ duration: 0.3, type: 'spring', stiffness: 100 }}
        style={{ width: '16rem' }}
      >
        <div className="flex flex-col h-full pt-24 pb-6">
          
          {/* Menu Items */}
          <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
            {menuItems.map((item, index) => (
              <motion.button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl font-medium transition-all ${
                  activeTab === item.id
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-200'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ x: 5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{item.icon}</span>
                  <span className="text-sm">{item.label}</span>
                </div>
                {item.badge && (
                  <motion.span
                    className={`px-2 py-1 rounded-lg text-xs font-bold ${
                      activeTab === item.id
                        ? 'bg-white/20 text-white'
                        : 'bg-red-100 text-red-600'
                    }`}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    {item.badge}
                  </motion.span>
                )}
              </motion.button>
            ))}
          </nav>

          {/* Bottom Section */}
          <div className="px-4 pt-4 border-t border-slate-200">
            <motion.div
              className="p-4 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex items-start gap-3 mb-3">
                <span className="text-2xl">??</span>
                <div>
                  <h4 className="text-sm font-bold text-slate-800 mb-1">Astuce du jour</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Utilisez l&apos;upload par lot pour traiter plusieurs factures simultan?ment.
                  </p>
                </div>
              </div>
              <motion.button
                className="w-full py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-semibold rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                En savoir plus
              </motion.button>
            </motion.div>

            <motion.div
              className="mt-4 p-3 rounded-xl bg-slate-50 flex items-center justify-between"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-xs text-slate-600 font-medium">Syst?me actif</span>
              </div>
              <span className="text-xs text-slate-400">v2.3.1</span>
            </motion.div>
          </div>
        </div>
      </motion.aside>
    </>
  );
};

export default Sidebar;
