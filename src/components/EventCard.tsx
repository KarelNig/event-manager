import React from 'react';
import { Event } from '@/types';

interface EventCardProps {
  event: Event;
  onEdit: (event: Event) => void;
  onDelete: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}

const EventCard = ({ event, onEdit, onDelete, onToggleFavorite }: EventCardProps) => {
  const eventDate = new Date(event.date);
  const formattedDate = isNaN(eventDate.getTime()) ? 'Invalid Date' : eventDate.toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const statusClasses = event.status === 'Planned' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800';
  const categoryClasses = {
    'Conference': 'bg-purple-100 text-purple-800',
    'Webinar': 'bg-indigo-100 text-indigo-800',
    'Meeting': 'bg-pink-100 text-pink-800',
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow duration-300 flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-800 pr-2">{event.title}</h3>
          <button onClick={() => onToggleFavorite(event.id)} className="text-gray-400 hover:text-yellow-500 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${event.isFavorite ? 'text-yellow-400 fill-current' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.539 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.196-1.539-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
          </button>
        </div>
        <p className="text-gray-600 mb-4">{event.description || 'Нет описания.'}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          <span className={`px-2 py-1 text-xs font-semibold rounded-full ${categoryClasses[event.category]}`}>{event.category}</span>
          <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusClasses}`}>{event.status}</span>
        </div>
        <div className="text-sm text-gray-500">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 inline mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          {formattedDate}
        </div>
      </div>
      <div className="flex justify-end gap-3 mt-6">
        <button onClick={() => onEdit(event)} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">
          Редактировать
        </button>
        <button onClick={() => onDelete(event.id)} className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors">
          Удалить
        </button>
      </div>
    </div>
  );
};

export default EventCard;