'use client';

import { useDrop } from 'react-dnd';
import { Inquiry } from '@/types';
import { InquiryCard } from './InquiryCard';
import { useInquiryStore } from '../../store/inquiryStore';
import { getPhaseLabel, formatCurrency } from '../../lib/utils';

interface KanbanColumnProps {
  phase: Inquiry['phase'];
  inquiries: Inquiry[];
}

export function KanbanColumn({ phase, inquiries }: KanbanColumnProps) {
  const { updateInquiryPhase } = useInquiryStore();

  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'inquiry',
    drop: (item: Inquiry) => {
      if (item.phase !== phase) {
        updateInquiryPhase(item.id, phase);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  const totalValue = inquiries.reduce((sum, inquiry) => sum + inquiry.potentialValue, 0);
  const phaseLabel = getPhaseLabel(phase);

  return (
    <div
      ref={drop}
      className={`
        flex-1 min-w-[280px] bg-gray-50 rounded-lg p-4
        ${isOver ? 'ring-2 ring-blue-400 ring-inset' : ''}
      `}
    >
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-lg font-semibold text-gray-900">{phaseLabel}</h2>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-200 text-gray-800">
            {inquiries.length}
          </span>
        </div>
        <div className="text-sm text-gray-600">
          Total: {formatCurrency(totalValue)}
        </div>
      </div>

      <div className="space-y-3">
        {inquiries.map((inquiry) => (
          <InquiryCard key={inquiry.id} inquiry={inquiry} />
        ))}
        
        {inquiries.length === 0 && (
          <div className="text-center py-8 text-gray-500 text-sm">
            No inquiries in this phase
          </div>
        )}
      </div>
    </div>
  );
}