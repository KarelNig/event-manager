import { Event } from "@/types";

const initialEvents: Event[] = [
  {
    id: '1',
    title: 'Next.js Global Summit',
    description: 'A deep dive into the latest features of Next.js 14 and beyond. Hosted by Vercel.',
    date: '2025-10-20T10:00:00Z',
    category: 'Conference',
    status: 'Planned',
    isFavorite: true,
  },
  {
    id: '2',
    title: 'Weekly Team Sync',
    description: 'Regular sync-up to discuss project progress and blockers.',
    date: '2025-08-19T14:00:00Z',
    category: 'Meeting',
    status: 'Planned',
  },
  {
    id: '3',
    title: 'Advanced TypeScript Webinar',
    description: 'Exploring advanced patterns, decorators, and conditional types in TypeScript.',
    date: '2025-07-25T16:00:00Z',
    category: 'Webinar',
    status: 'Completed',
  },
  {
    id: '4',
    title: 'Project Kick-off: New Mobile App',
    date: '2025-09-01T09:00:00Z',
    category: 'Meeting',
    status: 'Planned',
  },
];

export const eventService = {
  getEvents: (): Event[] => {
    if (typeof window === 'undefined') return [];
    const eventsJson = localStorage.getItem('events');
    if (eventsJson) {
      return JSON.parse(eventsJson);
    } else {
      localStorage.setItem('events', JSON.stringify(initialEvents));
      return initialEvents;
    }
  },
  saveEvents: (events: Event[]) => {
    if (typeof window === 'undefined') return;
    localStorage.setItem('events', JSON.stringify(events));
  },
};