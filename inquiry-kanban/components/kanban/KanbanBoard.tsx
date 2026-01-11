'use client';

import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { useInquiryStore } from '../../store/inquiryStore';
import { KanbanColumn } from './KanbanColumn';
import { Inquiry } from '@/types';

const PHASES: Inquiry['phase'][] = ['new', 'sent_to_hotels', 'offers_received', 'completed'];

export function KanbanBoard() {
  const { filteredInquiries } = useInquiryStore();

  const inquiriesByPhase = PHASES.reduce((acc, phase) => {
    acc[phase] = filteredInquiries.filter(inquiry => inquiry.phase === phase);
    return acc;
  }, {} as Record<Inquiry['phase'], Inquiry[]>);

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="flex flex-col h-full">
        <div className="flex-1 overflow-x-auto">
          <div className="flex space-x-4 min-h-full pb-4">
            {PHASES.map((phase) => (
              <KanbanColumn
                key={phase}
                phase={phase}
                inquiries={inquiriesByPhase[phase] || []}
              />
            ))}
          </div>
        </div>
      </div>
    </DndProvider>
  );
}