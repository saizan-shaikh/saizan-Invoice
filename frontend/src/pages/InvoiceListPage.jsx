import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getInvoices } from '../services/api';
import { FileText, Plus, Eye } from 'lucide-react';

const InvoiceListPage = () => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        const { data } = await getInvoices();
        setInvoices(data);
      } catch (error) {
        console.error('Failed to fetch invoices', error);
      } finally {
        setLoading(false);
      }
    };
    fetchInvoices();
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto bg-gray-800 rounded-xl shadow-2xl border border-gray-700 p-4 md:p-8">
        
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-0 justify-between items-center mb-6 md:mb-8 border-b border-gray-700 pb-4 md:pb-5">
          <h1 className="text-3xl font-extrabold text-cyan-400 flex items-center gap-3">
            <FileText size={32} /> Invoice Dashboard
          </h1>
          <Link
            to="/"
            className="w-full sm:w-auto justify-center flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-lg shadow-cyan-600/20"
          >
            <Plus size={20} /> Create New
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-20 text-cyan-500 animate-pulse">Loading invoices...</div>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-gray-700 shadow-inner bg-gray-900">
            <table className="w-full min-w-[800px] text-left">
              <thead className="bg-gray-800 text-cyan-400">
                <tr>
                  <th className="py-4 px-6 font-semibold border-b border-gray-700">Invoice #</th>
                  <th className="py-4 px-6 font-semibold border-b border-gray-700">Client</th>
                  <th className="py-4 px-6 font-semibold border-b border-gray-700">Date</th>
                  <th className="py-4 px-6 font-semibold border-b border-gray-700">Amount</th>
                  <th className="py-4 px-6 font-semibold border-b border-gray-700">Status</th>
                  <th className="py-4 px-6 text-center font-semibold border-b border-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {invoices.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="py-12 text-center text-gray-500 italic">
                      No invoices found. Start by creating one!
                    </td>
                  </tr>
                ) : (
                  invoices.map((inv) => (
                    <tr key={inv._id} className="border-b border-gray-800 hover:bg-gray-800/50 transition-colors group">
                      <td className="py-4 px-6 font-mono text-gray-300 group-hover:text-cyan-300 transition-colors">{inv.invoiceNumber}</td>
                      <td className="py-4 px-6 font-medium text-gray-200">{inv.customer?.name}</td>
                      <td className="py-4 px-6 text-gray-400">{new Date(inv.createdAt).toLocaleDateString()}</td>
                      <td className="py-4 px-6 font-bold text-gray-100">${inv.totalAmount?.toFixed(2)}</td>
                      <td className="py-4 px-6">
                        <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                          inv.paymentStatus === 'Paid' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                        }`}>
                          {inv.paymentStatus}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <Link 
                          to={`/preview/${inv._id}`}
                          className="inline-flex items-center justify-center p-2 text-cyan-400 hover:text-white bg-cyan-400/10 hover:bg-cyan-500 rounded-lg transition-all"
                          title="View Invoice"
                        >
                          <Eye size={18} />
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default InvoiceListPage;
