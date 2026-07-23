import React, { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { ProjectItem, ServiceCategory } from '../types';

interface AddProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProject: (project: Omit<ProjectItem, 'id' | 'createdAt'>) => void;
}

export const AddProjectModal: React.FC<AddProjectModalProps> = ({
  isOpen,
  onClose,
  onAddProject,
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ServiceCategory>('restoran');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [liveUrl, setLiveUrl] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      alert('Molimo unesite naslov i opis rada.');
      return;
    }

    let categoryLabel = 'Restoran / Meni';
    if (category === 'apartman') categoryLabel = 'Apartman / Smještaj';
    if (category === 'mali_biznis') categoryLabel = 'Mali Biznis';
    if (category === 'kucni_biznis') categoryLabel = 'Kućni Biznis / Zanat';
    if (category === 'drugo') categoryLabel = 'Ostalo';

    onAddProject({
      title: title.trim(),
      category,
      categoryLabel,
      description: description.trim(),
      imageUrl: imageUrl.trim() || undefined,
      liveUrl: liveUrl.trim() || undefined,
    });

    // Reset
    setTitle('');
    setDescription('');
    setImageUrl('');
    setLiveUrl('');
    onClose();
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setImageUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
          <div className="flex items-center gap-2">
            <Plus className="w-5 h-5 text-blue-600" />
            <h3 className="text-base font-bold uppercase tracking-wider text-slate-900">Dodaj novi rad u portfolio</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-200/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-slate-900">
          
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Naziv radne prezentacije / sajta: *
            </label>
            <input
              type="text"
              required
              placeholder="npr. Restoran Porto - Digitalni Meni"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-600 font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Kategorija:
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as ServiceCategory)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-600 font-medium"
            >
              <option value="restoran">Restoran / Meni</option>
              <option value="apartman">Apartman / Smještaj</option>
              <option value="mali_biznis">Mali Biznis</option>
              <option value="kucni_biznis">Kućni Biznis / Zanat</option>
              <option value="drugo">Ostalo</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Opis rada: *
            </label>
            <textarea
              required
              rows={3}
              placeholder="Opišite šta sajt sadrži (npr. QR meni sa slikama, dvojezičnost, forma za upit...)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-600 font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Slika projekta (Link ili Otpremi fajl):
            </label>
            <div className="space-y-2">
              <input
                type="url"
                placeholder="https://... (URL slike sa interneta)"
                value={imageUrl.startsWith('data:') ? '' : imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-blue-600"
              />
              <div className="text-center text-xs text-slate-400">- ili otpremite sliku sa uređaja -</div>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="w-full text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200 cursor-pointer"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Link ka sajtu (Nije obavezno):
            </label>
            <input
              type="url"
              placeholder="https://mojsajt.com"
              value={liveUrl}
              onChange={(e) => setLiveUrl(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-600 font-medium"
            />
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-slate-500 hover:text-slate-900 text-xs font-semibold uppercase tracking-wider"
            >
              Otkaži
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider shadow-sm"
            >
              Sačuvaj rad
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
