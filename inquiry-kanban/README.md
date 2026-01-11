# Inquiry Kanban Board

A Next.js 14 application for managing B2B event inquiries with drag-and-drop functionality.

### Prerequisites
- Node.js 18 or higher
- npm or yarn
- Git

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone My repository-url what I sent
   cd inquiry-kanban
   npm install

First, run the development server:

```bash
npm run dev
# or
yarn dev if you install yarn but I choosed npm

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.


Project Structure Overview 

inquiry-kanban/
├── app/
│   ├── api/inquiries/           # Mock API endpoints
│   │   ├── [id]/route.ts        # Single inquiry operations
│   │   └── route.ts             # All inquiries endpoint
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout component
│   └── page.tsx                 # Main application page
│
├── components/
│   ├── filters/                 # Filter components
│   │   └── FilterPanel.tsx      # Search and filter controls
│   ├── kanban/                  # Kanban board components
│   │   ├── DetailPanel.tsx      # Inquiry details modal
│   │   ├── InquiryCard.tsx      # Draggable card
│   │   ├── KanbanBoard.tsx      # Main board with DnD
│   │   └── KanbanColumn.tsx     # Individual phase column
│   └── ui/                      # Reusable UI components
│       ├── Button.tsx           # Button component
│       └── Card.tsx             # Card component
│
├── lib/
│   ├── data.ts                  # Sample inquiry data
│   └── utils.ts                 # Utility functions
│
├── store/
│   └── inquiryStore.ts          # Zustand state management
│
├── types/
│   └── index.ts                 # TypeScript definitions
│
├── next.config.js               # Next.js configuration
├── package.json                 # Dependencies
├── postcss.config.js            # PostCSS configuration
└── tailwind.config.js           # Tailwind CSS configuration



Libraries Used and Why
Core Framework
Next.js 14 - Modern React framework with App Router, built-in optimizations

React 18 - UI library with hooks for component management

TypeScript - Type safety and better developer experience

Styling
Tailwind CSS - Utility-first CSS for rapid UI development

PostCSS + Autoprefixer - CSS processing and browser compatibility

State Management
Zustand - Minimal state management with TypeScript support

React DnD - Drag and drop functionality for kanban board

Utilities
date-fns - Lightweight date formatting library

debounce - Input debouncing for search functionality

