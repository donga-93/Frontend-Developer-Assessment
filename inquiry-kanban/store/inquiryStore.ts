import { create } from 'zustand';
import { Inquiry, Filters } from '@/types';

interface InquiryStore {
  inquiries: Inquiry[];
  filteredInquiries: Inquiry[];
  filters: Filters;
  selectedInquiry: Inquiry | null;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setInquiries: (inquiries: Inquiry[]) => void;
  setFilters: (filters: Partial<Filters>) => void;
  clearFilters: () => void;
  selectInquiry: (inquiry: Inquiry | null) => void;
  updateInquiryPhase: (id: string, phase: Inquiry['phase']) => void;
  updateInquiryOptimistic: (id: string, updates: Partial<Inquiry>) => void;
}

const initialFilters: Filters = {
  clientName: '',
  dateRange: { start: null, end: null },
  minValue: 0,
};

export const useInquiryStore = create<InquiryStore>((set, get) => ({
  inquiries: [],
  filteredInquiries: [],
  filters: initialFilters,
  selectedInquiry: null,
  isLoading: false,
  error: null,

  setInquiries: (inquiries) => {
    const { filters } = get();
    const filtered = filterInquiries(inquiries, filters);
    set({ inquiries, filteredInquiries: filtered });
  },

  setFilters: (newFilters) => {
    const state = get();
    const filters = { ...state.filters, ...newFilters };
    const filteredInquiries = filterInquiries(state.inquiries, filters);
    set({ filters, filteredInquiries });
    updateURLParams(filters);
  },

  clearFilters: () => {
    set({ filters: initialFilters });
    const state = get();
    set({ filteredInquiries: state.inquiries });
    updateURLParams(initialFilters);
  },

  selectInquiry: (inquiry) => set({ selectedInquiry: inquiry }),

  updateInquiryPhase: async (id, phase) => {
    const state = get();
    
    // Optimistic update
    const updatedInquiries = state.inquiries.map(inquiry =>
      inquiry.id === id ? { ...inquiry, phase, updatedAt: new Date().toISOString() } : inquiry
    );
    
    set({
      inquiries: updatedInquiries,
      filteredInquiries: filterInquiries(updatedInquiries, state.filters)
    });

    // Simulate API call
    try {
      const response = await fetch(`/api/inquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phase }),
      });

      if (!response.ok) {
        throw new Error('Failed to update inquiry');
      }
    } catch (error) {
      // Revert optimistic update on error
      set({
        inquiries: state.inquiries,
        filteredInquiries: filterInquiries(state.inquiries, state.filters)
      });
      console.error('Failed to update inquiry:', error);
    }
  },

  updateInquiryOptimistic: (id, updates) => {
    const state = get();
    const updatedInquiries = state.inquiries.map(inquiry =>
      inquiry.id === id ? { ...inquiry, ...updates, updatedAt: new Date().toISOString() } : inquiry
    );
    
    set({
      inquiries: updatedInquiries,
      filteredInquiries: filterInquiries(updatedInquiries, state.filters)
    });
  },
}));

// Helper functions
function filterInquiries(inquiries: Inquiry[], filters: Filters): Inquiry[] {
  return inquiries.filter(inquiry => {
    // Client name filter
    if (filters.clientName && !inquiry.clientName.toLowerCase().includes(filters.clientName.toLowerCase())) {
      return false;
    }

    // Minimum value filter
    if (filters.minValue > 0 && inquiry.potentialValue < filters.minValue) {
      return false;
    }

    // Date range filter
    if (filters.dateRange.start || filters.dateRange.end) {
      const eventDate = new Date(inquiry.eventDate);
      
      if (filters.dateRange.start && eventDate < filters.dateRange.start) {
        return false;
      }
      
      if (filters.dateRange.end && eventDate > filters.dateRange.end) {
        return false;
      }
    }

    return true;
  });
}

function updateURLParams(filters: Filters) {
  const params = new URLSearchParams();
  
  if (filters.clientName) params.set('client', filters.clientName);
  if (filters.minValue > 0) params.set('minValue', filters.minValue.toString());
  if (filters.dateRange.start) params.set('start', filters.dateRange.start.toISOString());
  if (filters.dateRange.end) params.set('end', filters.dateRange.end.toISOString());
  
  const queryString = params.toString();
  const newUrl = queryString ? `?${queryString}` : window.location.pathname;
  window.history.pushState({}, '', newUrl);
}