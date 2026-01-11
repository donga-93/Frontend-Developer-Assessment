Drag-and-Drop Approach

Why React DnD?
I chose React DnD for the drag-and-drop functionality because:

Mature and Well-Maintained: React DnD has been around for years with regular updates and a large community

Flexible API: The useDrag and useDrop hooks provide a clean, declarative API that integrates well with React

TypeScript Support: Excellent TypeScript definitions out of the box


Customization: Allows for custom drag previews and drop effects

Alternatives Considered:

dnd-kit: Modern but less mature, smaller ecosystem

react-beautiful-dnd: Excellent UX but deprecated and no longer maintained

Native HTML5 Drag and Drop: Too low-level, would require significant custom implementation

Implementation Details:

Used HTML5Backend for cross-browser compatibility

Created separate useDrag hook for cards and useDrop hook for columns

Added visual feedback with opacity changes during drag

Implemented optimistic updates for immediate UI response



State Management Structure

Why Zustand?
I chose Zustand over other state management solutions because:

Minimal Boilerplate: Significantly less code than Redux

TypeScript First: Excellent type inference and safety

Small Bundle Size: Only ~1.6KB minified+gzipped

Uses React hooks naturally

DevTools Support: Built-in middleware for debugging

State Structure:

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


Key Design Decisions:

Derived State: filteredInquiries is computed from inquiries and filters

Optimistic Updates: Phase changes update UI immediately, then sync with API

Centralized Store: Single source of truth for all inquiry-related state

Jotai: Similar to Zustand but different mental model

MobX: More complex, better for large-scale reactive applications




UX Decisions and Alternatives
1. Kanban Board Layout
Decision: Horizontal scrolling columns on mobile, flex layout on desktop
Why: Maintains kanban metaphor on all devices
Alternative: Stacked columns on mobile (considered but rejected for consistency)

2. Filter Panel
Decision: Collapsible filter panel with debounced search
Why: Balances functionality with screen real estate


3. Detail View
Decision: Modal overlay instead of separate page
Why: Maintains context of kanban board
Alternative: Slide-out panel (considered but modal felt more appropriate)

4. Visual Indicators
Decision: Color-coded phases and high-value badges 
Why: Quick visual scanning and prioritization
Alternative: Icons only (rejected for clarity)

5. Drag Feedback
Decision: Opacity reduction and drop target highlighting
Why: Clear visual feedback during drag operations


6. Error Handling
Decision: Inline error messages with retry buttons
Why: Non-disruptive error recovery
Alternative: Global error toast (considered but less user-friendly)



What I Would Improve With More Time

Backend Integration
Real Database: PostgreSQL/MS-SQL instead of mock data

Authentication: User roles and permissions

Audit Logging: Track all changes to inquiries

File Uploads: Attach documents to inquiries

Email Integration: Notifications for phase changes

And many more issues after thinking carefully  :D :D