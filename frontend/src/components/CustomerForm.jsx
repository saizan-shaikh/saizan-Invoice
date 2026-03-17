import React from 'react';

const CustomerForm = ({ customer, setCustomer }) => {
  const handleChange = (e) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-gray-800 p-4 md:p-6 rounded-lg shadow-lg border border-gray-700 mb-6">
      <h2 className="text-xl font-semibold text-cyan-400 mb-4 border-b border-gray-700 pb-2">Customer Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-gray-400 text-sm font-bold mb-2">Name</label>
          <input
            type="text"
            name="name"
            value={customer.name}
            onChange={handleChange}
            className="w-full bg-gray-900 text-gray-100 border border-gray-700 rounded py-2 px-3 focus:outline-none focus:border-cyan-500 transition-colors"
            placeholder="Client Name"
            required
          />
        </div>
        <div>
          <label className="block text-gray-400 text-sm font-bold mb-2">Email</label>
          <input
            type="email"
            name="email"
            value={customer.email}
            onChange={handleChange}
            className="w-full bg-gray-900 text-gray-100 border border-gray-700 rounded py-2 px-3 focus:outline-none focus:border-cyan-500 transition-colors"
            placeholder="client@example.com"
            required
          />
        </div>
        <div>
          <label className="block text-gray-400 text-sm font-bold mb-2">Phone</label>
          <input
            type="tel"
            name="phone"
            value={customer.phone}
            onChange={handleChange}
            className="w-full bg-gray-900 text-gray-100 border border-gray-700 rounded py-2 px-3 focus:outline-none focus:border-cyan-500 transition-colors"
            placeholder="+1 234 567 890"
            required
          />
        </div>
        <div>
          <label className="block text-gray-400 text-sm font-bold mb-2">Address</label>
          <input
            type="text"
            name="address"
            value={customer.address}
            onChange={handleChange}
            className="w-full bg-gray-900 text-gray-100 border border-gray-700 rounded py-2 px-3 focus:outline-none focus:border-cyan-500 transition-colors"
            placeholder="123 Street Name, City"
            required
          />
        </div>
      </div>
    </div>
  );
};

export default CustomerForm;
