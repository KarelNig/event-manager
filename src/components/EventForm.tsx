import React from 'react';
import { Event } from '@/types';

interface EventFormProps {
  event: Event | null;
  onSave: (event: Omit<Event, 'id'> & { id?: string }) => void;
  onCancel: () => void;
}

const EventForm = ({ event, onSave, onCancel }: EventFormProps) => {
  const [formData, setFormData] = React.useState({
    title: event?.title || '',
    description: event?.description || '',
    date: event?.date ? new Date(event.date).toISOString().substring(0, 16) : '',
    category: event?.category || 'Conference',
    status: event?.status || 'Planned',
  });
  const [errors, setErrors] = React.useState<{ [key: string]: string }>({});

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.title.trim()) newErrors.title = 'Название обязательно для заполнения.';
    if (!formData.date) {
        newErrors.date = 'Дата обязательна для заполнения.';
    } else if (new Date(formData.date) < new Date() && !event) {
        newErrors.date = 'Дата не может быть в прошлом.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSave({
        ...event,
        ...formData,
        date: new Date(formData.date).toISOString(),
      });
    }
  };
  
  const inputClass = "w-full px-3 py-2 text-gray-800 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500";
  const errorClass = "text-red-500 text-sm mt-1";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700">Название</label>
        <input type="text" name="title" id="title" value={formData.title} onChange={handleChange} className={inputClass} />
        {errors.title && <p className={errorClass}>{errors.title}</p>}
      </div>
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700">Описание</label>
        <textarea name="description" id="description" value={formData.description} onChange={handleChange} rows={3} className={inputClass}></textarea>
      </div>
      <div>
        <label htmlFor="date" className="block text-sm font-medium text-gray-700">Дата и время</label>
        <input type="datetime-local" name="date" id="date" value={formData.date} onChange={handleChange} className={inputClass} />
        {errors.date && <p className={errorClass}>{errors.date}</p>}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700">Категория</label>
          <select name="category" id="category" value={formData.category} onChange={handleChange} className={inputClass}>
            <option>Conference</option>
            <option>Webinar</option>
            <option>Meeting</option>
          </select>
        </div>
        <div>
          <label htmlFor="status" className="block text-sm font-medium text-gray-700">Статус</label>
          <select name="status" id="status" value={formData.status} onChange={handleChange} className={inputClass}>
            <option>Planned</option>
            <option>Completed</option>
          </select>
        </div>
      </div>
      <div className="flex justify-end gap-4 pt-4">
        <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 focus:outline-none">
          Отмена
        </button>
        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 focus:outline-none">
          {event ? 'Сохранить изменения' : 'Создать мероприятие'}
        </button>
      </div>
    </form>
  );
};

export default EventForm;