export interface Event {
  id: string;
  title: string;
  description?: string;
  date: string;
  category: 'Conference' | 'Webinar' | 'Meeting';
  status: 'Planned' | 'Completed';
  isFavorite?: boolean;
}