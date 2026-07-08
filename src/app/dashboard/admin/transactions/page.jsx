"use client";
import { useState } from 'react';
import { FiHash, FiCalendar, FiDollarSign, FiUser, FiBriefcase, FiCheckCircle } from 'react-icons/fi';

// Dummy Transactions Data
const initialTransactions = [
    {
        id: "TXN-982374982",
        property: "Luxury Modern Apartment",
        tenant: "Sarah Connor",
        owner: "David Owner",
        amount: 18000,
        date: "01 Oct 2026",
        status: "Completed"
    },
    {
        id: "TXN-847291034",
        property: "Cozy Downtown Studio",
        tenant: "Mike Johnson",
        owner: "Alice Smith",
        amount: 12000,
        date: "28 Sep 2026",
        status: "Completed"
    },
    {
        id: "TXN-738291045",
        property: "Riverside Villa",
        tenant: "John Doe",
        owner: "David Owner",
        amount: 25000,
        date: "15 Sep 2026",
        status: "Completed"
    }
];

export default function AdminTransactionsPage() {
    const [transactions] = useState(initialTransactions);

    return (
        <div className="p-4 md:p-8 w-full bg-gray-50 min-h-screen pb-20">
            
            {/* Header Section */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Transaction History</h1>
                <p className="text-gray-500">Monitor all successful payments and financial records.</p>
            </div>

            {/* Table Section */}
            <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 text-sm uppercase tracking-wider">
                                <th className="p-6 font-semibold">Transaction ID & Date</th>
                                <th className="p-6 font-semibold">Property Info</th>
                                <th className="p-6 font-semibold">Tenant & Owner</th>
                                <th className="p-6 font-semibold">Amount</th>
                                <th className="p-6 font-semibold text-right">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {transactions.map((txn) => (
                                <tr key={txn.id} className="hover:bg-gray-50/50 transition-colors">
                                    
                                    {/* Transaction ID & Date */}
                                    <td className="p-6">
                                        <div className="flex flex-col">
                                            <span className="font-bold text-blue-600 flex items-center gap-1 mb-1">
                                                <FiHash className="text-blue-400" /> {txn.id}
                                            </span>
                                            <span className="text-sm text-gray-500 flex items-center gap-1">
                                                <FiCalendar className="text-gray-400" /> {txn.date}
                                            </span>
                                        </div>
                                    </td>

                                    {/* Property Name */}
                                    <td className="p-6">
                                        <h3 className="font-bold text-gray-900">{txn.property}</h3>
                                    </td>

                                    {/* Tenant & Owner Info */}
                                    <td className="p-6 text-sm">
                                        <div className="flex flex-col gap-1">
                                            <span className="text-gray-900 flex items-center gap-1">
                                                <FiUser className="text-gray-400" /> <span className="text-gray-500">Tenant:</span> {txn.tenant}
                                            </span>
                                            <span className="text-gray-900 flex items-center gap-1">
                                                <FiBriefcase className="text-gray-400" /> <span className="text-gray-500">Owner:</span> {txn.owner}
                                            </span>
                                        </div>
                                    </td>

                                    {/* Amount */}
                                    <td className="p-6 font-black text-gray-900 text-lg flex items-center gap-1 mt-2">
                                        <FiDollarSign className="text-green-500" /> {txn.amount}
                                    </td>

                                    {/* Status */}
                                    <td className="p-6 text-right">
                                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold inline-flex items-center gap-1">
                                            <FiCheckCircle /> {txn.status}
                                        </span>
                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Empty State */}
                {transactions.length === 0 && (
                    <div className="p-12 text-center flex flex-col items-center justify-center">
                        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                            <FiDollarSign size={32} className="text-gray-300" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">No Transactions Found</h3>
                        <p className="text-gray-500">No successful payments have been recorded yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
}