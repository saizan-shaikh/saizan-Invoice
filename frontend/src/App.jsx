import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import CreateInvoicePage from './pages/CreateInvoicePage';
import InvoiceListPage from './pages/InvoiceListPage';
import InvoiceDetailPage from './pages/InvoiceDetailPage';
import { Receipt, List } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const navItemClass = (path) => `flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
    location.pathname === path 
      ? 'bg-cyan-600/20 text-cyan-400 border border-cyan-500/30' 
      : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
  }`;

  return (
    <nav className="bg-gray-900 border-b border-gray-800 p-4 sticky top-0 z-10 print:hidden shadow-lg">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row gap-4 sm:gap-0 justify-between items-center print:hidden">
        <div className="text-2xl font-black text-white tracking-wider flex items-center gap-3">
          <div className="bg-cyan-500 p-2 rounded-lg text-gray-900 shadow-[0_0_15px_rgba(0,216,255,0.5)]">
             <Receipt size={24} />
          </div>
          Invoice<span className="text-cyan-400">Hub</span>
        </div>
        <div className="flex gap-4">
          <Link to="/" className={navItemClass('/')}>
            <Receipt size={18} /> Create Invoice
          </Link>
          <Link to="/list" className={navItemClass('/list')}>
            <List size={18} /> All Invoices
          </Link>
        </div>
      </div>
    </nav>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900 font-sans text-gray-100 selection:bg-cyan-500/30 flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<CreateInvoicePage />} />
            <Route path="/list" element={<InvoiceListPage />} />
            <Route path="/preview/:id" element={<InvoiceDetailPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
