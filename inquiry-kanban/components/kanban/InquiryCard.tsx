'use client';

import { useDrag } from 'react-dnd';
import { Inquiry } from '@/types';
import { useInquiryStore } from '../../store/inquiryStore';
import { formatCurrency, formatDate, formatRelativeDate, getPhaseColor } from '../../lib/utils';

interface InquiryCardProps {
  inquiry: Inquiry;
}

export function InquiryCard({ inquiry }: InquiryCardProps) {
  const { selectInquiry } = useInquiryStore();

  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'inquiry',
    item: inquiry,
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  const isHighValue = inquiry.potentialValue > 50000;

  return (
    <div
      ref={drag}
      onClick={() => selectInquiry(inquiry)}
      className={`
        cursor-pointer bg-white rounded-lg shadow-sm border p-4 mb-3 transition-all
        hover:shadow-md hover:border-blue-300 active:shadow-lg
        ${isDragging ? 'opacity-50' : 'opacity-100'}
        ${isHighValue ? 'border-l-4 border-l-yellow-500' : 'border-gray-200'}
      `}
    >
      <div className="flex justify-between items-start mb-2">
        <div>
          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getPhaseColor(inquiry.phase)}`}>
            {inquiry.id}
          </span>
        </div>
        {isHighValue && (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-yellow-100 text-yellow-800">
            High Value
          </span>
        )}
      </div>

      <h3 className="font-medium text-gray-900 truncate mb-1">
        {inquiry.clientName}
      </h3>
      
      <div className="text-sm text-gray-600 space-y-1">
        <div className="flex justify-between">
          <span>Event:</span>
          <span className="font-medium">{formatDate(inquiry.eventDate)}</span>
        </div>
        <div className="flex justify-between">
          <span>Guests:</span>
          <span className="font-medium">{inquiry.guestCount}</span>
        </div>
        <div className="flex justify-between">
          <span>Value:</span>
          <span className="font-medium">{formatCurrency(inquiry.potentialValue)}</span>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-gray-100 text-xs text-gray-500">
        Updated {formatRelativeDate(inquiry.updatedAt)}
      </div>
    </div>
  );
}