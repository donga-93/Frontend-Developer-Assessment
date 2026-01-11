export type InquiryPhase = 'new' | 'sent_to_hotels' | 'offers_received' | 'completed';

export interface Inquiry {
  id: string;
  clientName: string;
  contactPerson: string;
  eventType: string;
  eventDate: string;
  guestCount: number;
  potentialValue: number;
  phase: InquiryPhase;
  hotels: string[];
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface Filters {
  clientName: string;
  dateRange: {
    start: Date | null;
    end: Date | null;
  };
  minValue: number;
}

export interface ColumnStats {
  count: number;
  totalValue: number;
}