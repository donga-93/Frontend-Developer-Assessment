'use client';

import { useInquiryStore } from '../../store/inquiryStore';
import { Button } from '../../components/ui/Button';
import { Card, CardContent } from '../../components/ui/Card';
import { formatCurrency, formatDate, formatRelativeDate, getPhaseLabel } from '..//../lib/utils';
import { Inquiry } from '@/types';

export function DetailPanel() {
  const { selectedInquiry, selectInquiry, updateInquiryPhase } = useInquiryStore();

  if (!selectedInquiry) return null;

  const handlePhaseChange = (phase: Inquiry['phase']) => {
    updateInquiryPhase(selectedInquiry.id, phase);
  };

  const handleClose = () => {
    selectInquiry(null);
  };

  const isHighValue = selectedInquiry.potentialValue > 50000;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
        <Card>
          <CardContent className="p-0">
            {/* Header */}
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  {selectedInquiry.clientName}
                </h2>
                <p className="text-sm text-gray-600">
                  {selectedInquiry.id} • {selectedInquiry.eventType}
                </p>
              </div>
              <Button variant="ghost" onClick={handleClose}>
                ✕
              </Button>
            </div>

            {/* Content */}
            <div className="overflow-y-auto max-h-[calc(90vh-200px)]">
              <div className="p-6 space-y-6">
                {/* Basic Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-500">
                      Contact Person
                    </label>
                    <p className="mt-1 text-sm text-gray-900">
                      {selectedInquiry.contactPerson}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500">
                      Event Date
                    </label>
                    <p className="mt-1 text-sm text-gray-900">
                      {formatDate(selectedInquiry.eventDate)}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500">
                      Guest Count
                    </label>
                    <p className="mt-1 text-sm text-gray-900">
                      {selectedInquiry.guestCount} guests
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500">
                      Potential Value
                    </label>
                    <p className={`mt-1 text-sm font-medium ${isHighValue ? 'text-yellow-700' : 'text-gray-900'}`}>
                      {formatCurrency(selectedInquiry.potentialValue)}
                      {isHighValue && ' (High Value)'}
                    </p>
                  </div>
                </div>

                {/* Phase Selector */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Current Phase
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['new', 'sent_to_hotels', 'offers_received', 'completed'].map((phase) => (
                      <Button
                        key={phase}
                        variant={selectedInquiry.phase === phase ? 'primary' : 'outline'}
                        size="sm"
                        onClick={() => handlePhaseChange(phase as Inquiry['phase'])}
                      >
                        {getPhaseLabel(phase)}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Hotels */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Associated Hotels
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {selectedInquiry.hotels.map((hotel, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800"
                      >
                        {hotel}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Notes
                  </label>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-900 whitespace-pre-wrap">
                      {selectedInquiry.notes}
                    </p>
                  </div>
                </div>

                {/* Timestamps */}
                <div className="pt-4 border-t border-gray-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-500">
                    <div>
                      <span className="font-medium">Created:</span>{' '}
                      {formatDate(selectedInquiry.createdAt)} ({formatRelativeDate(selectedInquiry.createdAt)})
                    </div>
                    <div>
                      <span className="font-medium">Last Updated:</span>{' '}
                      {formatDate(selectedInquiry.updatedAt)} ({formatRelativeDate(selectedInquiry.updatedAt)})
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex justify-end">
              <Button variant="secondary" onClick={handleClose}>
                Close
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}