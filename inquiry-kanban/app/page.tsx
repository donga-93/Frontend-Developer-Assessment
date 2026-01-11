'use client';

import { useEffect } from 'react';
import { useInquiryStore } from '../store/inquiryStore';
import { FilterPanel } from '../components/filters/FilterPanel';
import { KanbanBoard } from '../components/kanban/KanbanBoard';
import { DetailPanel } from '../components/kanban/DetailPanel';
import { Button } from '../components/ui/Button';

export default function HomePage() {
  const { inquiries, setInquiries, isLoading, error } = useInquiryStore();

  useEffect(() => {
    const fetchInquiries = async () => {
      try {
        const response = await fetch('/api/inquiries');
        if (!response.ok) throw new Error('Failed to fetch inquiries');
        const data = await response.json();
        setInquiries(data);
      } catch (err) {
        console.error('Error fetching inquiries:', err);
      }
    };

    fetchInquiries();
  }, [setInquiries]);

  const totalValue = inquiries.reduce((sum, inquiry) => sum + inquiry.potentialValue, 0);
  const totalInquiries = inquiries.length;

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Inquiry Kanban Board</h1>
              <p className="mt-1 text-sm text-gray-600">
                B2B Event Management ERP System
              </p>
            </div>
            <div className="mt-4 sm:mt-0 flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                <span className="font-medium">{totalInquiries}</span> inquiries •{' '}
                <span className="font-medium">
                  {new Intl.NumberFormat('de-CH', {
                    style: 'currency',
                    currency: 'CHF',
                    minimumFractionDigits: 0,
                  }).format(totalValue)}
                </span> total value
              </div>
              <Button variant="primary">
                + New Inquiry
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="p-4 sm:p-6 lg:p-8">
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading inquiries...</p>
            </div>
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">Error loading inquiries</h3>
                <p className="mt-2 text-sm text-red-700">{error}</p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-3"
                  onClick={() => window.location.reload()}
                >
                  Retry
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <>
            <FilterPanel />
            <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
              <KanbanBoard />
            </div>
          </>
        )}
      </main>

      <DetailPanel />
    </div>
  );
}