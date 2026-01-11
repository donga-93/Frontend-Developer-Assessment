import { Inquiry } from '@/types';

export const sampleInquiries: Inquiry[] = [
  {
    id: "INQ-2026-0034",
    clientName: "Novartis AG",
    contactPerson: "Anna Mueller",
    eventType: "Conference",
    eventDate: "2026-03-15",
    guestCount: 120,
    potentialValue: 48500,
    phase: "offers_received",
    hotels: ["Grand Hotel Zurich", "Hotel Schweizerhof"],
    notes: "Client prefers city center location",
    createdAt: "2026-01-10T09:00:00Z",
    updatedAt: "2026-01-12T14:30:00Z"
  },
  {
    id: "INQ-2026-0035",
    clientName: "UBS Group AG",
    contactPerson: "Thomas Schmidt",
    eventType: "Gala Dinner",
    eventDate: "2026-04-20",
    guestCount: 80,
    potentialValue: 62000,
    phase: "new",
    hotels: ["Baur au Lac", "The Dolder Grand"],
    notes: "VIP event with high security requirements",
    createdAt: "2026-01-15T11:20:00Z",
    updatedAt: "2026-01-15T11:20:00Z"
  },
  {
    id: "INQ-2026-0036",
    clientName: "Swiss Re",
    contactPerson: "Maria Weber",
    eventType: "Board Meeting",
    eventDate: "2026-02-28",
    guestCount: 25,
    potentialValue: 18500,
    phase: "sent_to_hotels",
    hotels: ["Hotel President Wilson", "Mandarin Oriental"],
    notes: "Need 5 breakout rooms",
    createdAt: "2026-01-12T08:45:00Z",
    updatedAt: "2026-01-13T16:10:00Z"
  },
  {
    id: "INQ-2026-0037",
    clientName: "Roche Holding AG",
    contactPerson: "Christian Fischer",
    eventType: "Product Launch",
    eventDate: "2026-05-10",
    guestCount: 200,
    potentialValue: 75000,
    phase: "new",
    hotels: ["Kempinski Geneva", "Four Seasons"],
    notes: "International press will attend",
    createdAt: "2026-01-18T14:15:00Z",
    updatedAt: "2026-01-18T14:15:00Z"
  },
  {
    id: "INQ-2026-0038",
    clientName: "Zurich Insurance Group",
    contactPerson: "Lisa Schneider",
    eventType: "Team Building",
    eventDate: "2026-03-05",
    guestCount: 150,
    potentialValue: 32000,
    phase: "completed",
    hotels: ["Hotel Ascot", "Sheraton Zurich"],
    notes: "Outdoor activities planned",
    createdAt: "2026-01-05T10:30:00Z",
    updatedAt: "2026-01-20T09:45:00Z"
  },
  {
    id: "INQ-2026-0039",
    clientName: "ABB Ltd",
    contactPerson: "Markus Wagner",
    eventType: "Annual Conference",
    eventDate: "2026-06-18",
    guestCount: 300,
    potentialValue: 92000,
    phase: "offers_received",
    hotels: ["Mövenpick Hotel", "Radisson Blu"],
    notes: "Sustainable venue preferred",
    createdAt: "2026-01-14T13:20:00Z",
    updatedAt: "2026-01-16T11:30:00Z"
  }
];