'use client';
import React from 'react';
import { eventService } from '@/lib/event-service';
import { Event } from '@/types';
import EventCard from '@/components/EventCard';
import EventForm from '@/components/EventForm';
import Modal from '@/components/Modal';
import ConfirmationDialog from '@/components/ConfirmationDialog';

const EventManagerPage = () => {
  const [events, setEvents] = React.useState<Event[]>([]);
  const [filteredEvents, setFilteredEvents] = React.useState<Event[]>([]);
  const [isClient, setIsClient] = React.useState(false);

  const [activeTab, setActiveTab] = React.useState('all');
  const [filters, setFilters] = React.useState({ category: 'all', status: 'all', searchTerm: '' });
  const [sortConfig, setSortConfig] = React.useState({ key: 'date', direction: 'ascending' });

  const [isFormModalOpen, setIsFormModalOpen] = React.useState(false);
  const [editingEvent, setEditingEvent] = React.useState<Event | null>(null);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = React.useState(false);
  const [deletingEventId, setDeletingEventId] = React.useState<string | null>(null);

  React.useEffect(() => {
    setIsClient(true);
    setEvents(eventService.getEvents());
  }, []);

  React.useEffect(() => {
    let processedEvents = [...events];

    if (activeTab === 'favorites') {
      processedEvents = processedEvents.filter(event => event.isFavorite);
    }

    processedEvents = processedEvents.filter(event => {
      const categoryMatch = filters.category === 'all' || event.category === filters.category;
      const statusMatch = filters.status === 'all' || event.status === filters.status;
      const searchTermMatch = !filters.searchTerm || 
                              event.title.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
                              (event.description && event.description.toLowerCase().includes(filters.searchTerm.toLowerCase()));
      return categoryMatch && statusMatch && searchTermMatch;
    });

    processedEvents.sort((a, b) => {
      let aValue: string | number = a[sortConfig.key as keyof Event] as string;
      let bValue: string | number = b[sortConfig.key as keyof Event] as string;

      if (sortConfig.key === 'date') {
        aValue = new Date(aValue).getTime();
        bValue = new Date(bValue).getTime();
      }

      if (aValue < bValue) return sortConfig.direction === 'ascending' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'ascending' ? 1 : -1;
      return 0;
    });

    setFilteredEvents(processedEvents);
  }, [events, filters, sortConfig, activeTab]);

  const handleSaveEvent = (eventToSave: Omit<Event, 'id'> & { id?: string }) => {
    let updatedEvents;
    if (eventToSave.id) {
      updatedEvents = events.map(e => e.id === eventToSave.id ? (eventToSave as Event) : e);
    } else {
      updatedEvents = [...events, { ...eventToSave, id: Date.now().toString() } as Event];
    }
    setEvents(updatedEvents);
    eventService.saveEvents(updatedEvents);
    closeFormModal();
  };

  const handleDeleteEvent = (id: string) => {
    const updatedEvents = events.filter(e => e.id !== id);
    setEvents(updatedEvents);
    eventService.saveEvents(updatedEvents);
    closeConfirmModal();
  };
  
  const handleToggleFavorite = (id: string) => {
    const updatedEvents = events.map(e => 
      e.id === id ? { ...e, isFavorite: !e.isFavorite } : e
    );
    setEvents(updatedEvents);
    eventService.saveEvents(updatedEvents);
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSort = (key: 'date' | 'title') => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };
  
  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(filteredEvents, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "events.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const openFormModal = (event: Event | null = null) => {
    setEditingEvent(event);
    setIsFormModalOpen(true);
  };
  const closeFormModal = () => setIsFormModalOpen(false);
  const openConfirmModal = (id: string) => {
    setDeletingEventId(id);
    setIsConfirmModalOpen(true);
  };
  const closeConfirmModal = () => setIsConfirmModalOpen(false);

  if (!isClient) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center text-gray-500">Загрузка менеджера событий...</div>;
  }

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex flex-wrap justify-between items-center gap-4">
            <h1 className="text-3xl font-bold text-gray-900">Event Manager</h1>
            <button
              onClick={() => openFormModal()}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Добавить мероприятие
            </button>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="bg-white p-4 rounded-lg shadow-sm mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            <div className="lg:col-span-2">
              <label htmlFor="searchTerm" className="block text-sm font-medium text-gray-700">Поиск</label>
              <input type="text" name="searchTerm" id="searchTerm" placeholder="Поиск по названию или описанию..." value={filters.searchTerm} onChange={handleFilterChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"/>
            </div>
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700">Категория</label>
              <select id="category" name="category" value={filters.category} onChange={handleFilterChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm">
                <option value="all">Все</option>
                <option value="Conference">Conference</option>
                <option value="Webinar">Webinar</option>
                <option value="Meeting">Meeting</option>
              </select>
            </div>
            <div>
              <label htmlFor="status" className="block text-sm font-medium text-gray-700">Статус</label>
              <select id="status" name="status" value={filters.status} onChange={handleFilterChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm">
                <option value="all">Все</option>
                <option value="Planned">Planned</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap justify-between items-center gap-4">
            <div className="flex space-x-1 rounded-lg bg-gray-200 p-1">
                <button onClick={() => setActiveTab('all')} className={`px-3 py-1 text-sm font-medium rounded-md ${activeTab === 'all' ? 'bg-white text-gray-700 shadow' : 'text-gray-500 hover:bg-gray-100'}`}>Все</button>
                <button onClick={() => setActiveTab('favorites')} className={`px-3 py-1 text-sm font-medium rounded-md ${activeTab === 'favorites' ? 'bg-white text-gray-700 shadow' : 'text-gray-500 hover:bg-gray-100'}`}>Избранные</button>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-gray-600">Сортировать по:</span>
                <button onClick={() => handleSort('date')} className={`font-medium ${sortConfig.key === 'date' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-800'}`}>Дате</button>
                <button onClick={() => handleSort('title')} className={`font-medium ${sortConfig.key === 'title' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-800'}`}>Названию</button>
              </div>
              <button onClick={handleExport} className="text-sm font-medium text-blue-600 hover:text-blue-800">Экспорт в JSON</button>
            </div>
          </div>
        </div>

        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map(event => (
              <EventCard key={event.id} event={event} onEdit={openFormModal} onDelete={openConfirmModal} onToggleFavorite={handleToggleFavorite} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 px-4 bg-white rounded-lg shadow-sm">
            <h3 className="text-xl font-medium text-gray-800">Мероприятия не найдены</h3>
            <p className="text-gray-500 mt-2">Попробуйте изменить фильтры или добавить новое мероприятие.</p>
          </div>
        )}
      </main>

      <Modal isOpen={isFormModalOpen} onClose={closeFormModal} title={editingEvent ? 'Редактировать мероприятие' : 'Создать новое мероприятие'}>
        <EventForm event={editingEvent} onSave={handleSaveEvent} onCancel={closeFormModal} />
      </Modal>

      <ConfirmationDialog
        isOpen={isConfirmModalOpen}
        onClose={closeConfirmModal}
        onConfirm={() => { if(deletingEventId) handleDeleteEvent(deletingEventId) }}
        title="Подтвердить удаление"
        message="Вы уверены, что хотите удалить это мероприятие? Это действие нельзя будет отменить."
      />
    </div>
  );
};

export default EventManagerPage;