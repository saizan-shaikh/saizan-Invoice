import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getInvoiceById } from '../services/api';
import InvoicePreview from '../components/InvoicePreview';
import { ArrowLeft, Printer } from 'lucide-react';

const InvoiceDetailPage = () => {
  const { id } = useParams();
  const [invoice, setInvoice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchInvoice = async () => {
      try {
        const { data } = await getInvoiceById(id);
        setInvoice(data);
      } catch (err) {
        setError('Could not fetch invoice details.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchInvoice();
  }, [id]);

  if (loading) {
    return <div className="min-h-screen bg-gray-900 flex items-center justify-center text-cyan-500 text-xl animate-pulse">Loading Invoice...</div>;
  }

  if (error || !invoice) {
    return (
      <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center">
        <div className="text-red-400 text-xl font-medium mb-4">{error || 'Invoice not found'}</div>
        <Link to="/list" className="text-cyan-400 hover:text-cyan-300 flex items-center gap-2">
          <ArrowLeft size={20} /> Back to Invoices
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-0 justify-between items-center mb-6 print:hidden">
          <Link to="/list" className="w-full sm:w-auto justify-center sm:justify-start text-gray-400 hover:text-white flex items-center gap-2 transition-colors">
            <ArrowLeft size={20} /> Back to List
          </Link>
          <button 
            onClick={() => window.print()}
            className="w-full sm:w-auto justify-center bg-cyan-600 hover:bg-cyan-500 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 font-medium transition-colors shadow-lg"
          >
            <Printer size={20} /> Print Invoice
          </button>
        </div>
        
        <div className="bg-gray-100 rounded-lg p-2 print:p-0 print:bg-white overflow-hidden shadow-2xl">
           <InvoicePreview invoiceData={invoice} />
        </div>
      </div>
    </div>
  );
};

export default InvoiceDetailPage;
