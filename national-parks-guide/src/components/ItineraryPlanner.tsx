import React, { useState } from 'react';
import { Calendar, Plus, Trash2, ArrowUp, ArrowDown, Clock, MapPin, Mountain, Download, GripVertical, FileText } from 'lucide-react';
import { ItineraryItem } from '../types';

interface ItineraryPlannerProps {
  itinerary: ItineraryItem[];
  onAddItem: (item: Omit<ItineraryItem, 'id'>) => void;
  onRemoveItem: (id: string) => void;
  onReorderItem: (id: string, direction: 'up' | 'down') => void;
  onUpdateNotes: (id: string, notes: string) => void;
  parkName: string;
}

export const ItineraryPlanner: React.FC<ItineraryPlannerProps> = ({
  itinerary,
  onAddItem,
  onRemoveItem,
  onReorderItem,
  onUpdateNotes,
  parkName
}) => {
  const [activeDay, setActiveDay] = useState<number>(1);
  const [customTitle, setCustomTitle] = useState('');
  const [customMinutes, setCustomMinutes] = useState(60);
  const [isAddingCustom, setIsAddingCustom] = useState(false);

  // Group items by day
  const maxDayInDb = Math.max(1, ...itinerary.map(i => i.day || i.dayNumber || 1));
  const [days, setDays] = useState<number[]>(Array.from({ length: Math.max(3, maxDayInDb) }, (_, i) => i + 1));

  const activeDayItems = itinerary.filter(item => (item.day || item.dayNumber || 1) === activeDay);

  // Calculate day totals
  const totalMinutes = activeDayItems.reduce((acc, item) => acc + (item.estimatedMinutes || item.estimatedDurationMinutes || 0), 0);
  const totalHours = (totalMinutes / 60).toFixed(1);


  const handleAddDay = () => {
    const nextDay = days.length + 1;
    setDays([...days, nextDay]);
    setActiveDay(nextDay);
  };

  const handleCreateCustomItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTitle.trim()) return;
    onAddItem({
      day: activeDay,
      type: 'custom',
      title: customTitle.trim(),
      category: 'Activity',
      estimatedMinutes: Number(customMinutes),
      notes: ''
    });
    setCustomTitle('');
    setIsAddingCustom(false);
  };

  const handleExportItinerary = () => {
    const textLines = [`=== ${parkName} Trip Itinerary ===\n`];
    days.forEach(d => {
      textLines.push(`--- DAY ${d} ---`);
      const items = itinerary.filter(i => i.day === d);
      if (items.length === 0) {
        textLines.push('  No activities planned.');
      } else {
        items.forEach((item, idx) => {
          textLines.push(`  ${idx + 1}. [${item.estimatedMinutes} mins] ${item.title} (${item.category})`);
          if (item.notes) textLines.push(`     Note: ${item.notes}`);
        });
      }
      textLines.push('\n');
    });

    const blob = new Blob([textLines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${parkName.toLowerCase().replace(/\s+/g, '-')}-itinerary.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-slate-900/90 backdrop-blur-xl rounded-2xl p-6 border border-slate-800 shadow-2xl space-y-6">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-emerald-950 border border-emerald-500/30 text-emerald-400">
              <Calendar className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-100">Trip Itinerary Planner</h3>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">Drag, re-order, and optimize your daily park schedule</p>
        </div>

        <button
          onClick={handleExportItinerary}
          className="flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-slate-200 transition shadow-md"
        >
          <Download className="w-4 h-4 text-emerald-400" />
          <span>Export Itinerary (.txt)</span>
        </button>
      </div>

      {/* Days Navigation Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 border-b border-slate-800">
        {days.map(dayNum => (
          <button
            key={dayNum}
            onClick={() => setActiveDay(dayNum)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center space-x-2 ${
              activeDay === dayNum
                ? 'bg-gradient-to-r from-emerald-600 to-teal-500 text-slate-950 shadow-lg shadow-emerald-950/40'
                : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            <span>Day {dayNum}</span>
            {itinerary.filter(i => i.day === dayNum).length > 0 && (
              <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${activeDay === dayNum ? 'bg-slate-950 text-emerald-400' : 'bg-slate-800 text-slate-300'}`}>
                {itinerary.filter(i => i.day === dayNum).length}
              </span>
            )}
          </button>
        ))}

        <button
          onClick={handleAddDay}
          className="px-3 py-2 rounded-xl text-xs font-bold bg-slate-950 hover:bg-slate-800 text-slate-400 border border-dashed border-slate-700 flex items-center space-x-1 shrink-0 transition"
        >
          <Plus className="w-3.5 h-3.5 text-emerald-400" />
          <span>Add Day</span>
        </button>
      </div>

      {/* Day Overview Summary */}
      <div className="flex items-center justify-between p-3.5 bg-slate-950/60 rounded-xl border border-slate-800 text-xs">
        <div className="flex items-center space-x-2 text-slate-300">
          <Clock className="w-4 h-4 text-amber-400" />
          <span>Estimated Day Duration: <strong className="text-white">{totalHours} hrs</strong> ({totalMinutes} mins)</span>
        </div>
        <span className="text-slate-400 font-semibold">{activeDayItems.length} activities scheduled</span>
      </div>

      {/* Itinerary List for Active Day */}
      <div className="space-y-3">
        {activeDayItems.length === 0 ? (
          <div className="p-8 bg-slate-950/40 rounded-2xl border border-dashed border-slate-800 text-center space-y-2">
            <Calendar className="w-8 h-8 text-slate-600 mx-auto" />
            <p className="text-sm font-semibold text-slate-300">No activities added for Day {activeDay}</p>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Add trails or POIs from the map view, or create custom activities below.
            </p>
          </div>
        ) : (
          activeDayItems.map((item, index) => {
            let categoryIcon = <FileText className="w-4 h-4 text-slate-400 shrink-0" />;
            if (item.type === 'trail') categoryIcon = <Mountain className="w-4 h-4 text-cyan-400 shrink-0" />;
            if (item.type === 'poi') categoryIcon = <MapPin className="w-4 h-4 text-amber-400 shrink-0" />;

            return (
              <div
                key={item.id}
                className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 hover:border-slate-700 transition space-y-3 group"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center space-x-3">
                    <div className="cursor-grab text-slate-600 group-hover:text-slate-400">
                      <GripVertical className="w-4 h-4" />
                    </div>
                    <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                      {categoryIcon}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white flex items-center gap-2">
                        {item.title}
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                          {item.estimatedMinutes} mins
                        </span>
                      </h4>
                      <span className="text-[11px] text-slate-400 capitalize">{item.category}</span>
                    </div>
                  </div>

                  {/* Reorder and Delete Controls */}
                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => onReorderItem(item.id, 'up')}
                      disabled={index === 0}
                      className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-30 text-slate-300 transition"
                      title="Move Up"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onReorderItem(item.id, 'down')}
                      disabled={index === activeDayItems.length - 1}
                      className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-30 text-slate-300 transition"
                      title="Move Down"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="p-1.5 rounded-lg bg-slate-900 hover:bg-rose-950/60 text-slate-400 hover:text-rose-400 transition ml-2"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Notes Input */}
                <input
                  type="text"
                  placeholder="Add custom note (e.g. bring camera, reserve parking...)"
                  value={item.notes || ''}
                  onChange={(e) => onUpdateNotes(item.id, e.target.value)}
                  className="w-full bg-slate-900/90 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition"
                />
              </div>
            );
          })
        )}
      </div>

      {/* Add Custom Activity Form */}
      {isAddingCustom ? (
        <form onSubmit={handleCreateCustomItem} className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
          <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
            Add Custom Activity to Day {activeDay}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              placeholder="Activity Name (e.g., Sunset Photography)"
              value={customTitle}
              onChange={(e) => setCustomTitle(e.target.value)}
              className="sm:col-span-2 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              required
            />
            <input
              type="number"
              placeholder="Est Minutes"
              value={customMinutes}
              onChange={(e) => setCustomMinutes(Number(e.target.value))}
              className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
              min={15}
              max={600}
            />
          </div>
          <div className="flex justify-end space-x-2">
            <button
              type="button"
              onClick={() => setIsAddingCustom(false)}
              className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs font-semibold text-slate-300 hover:bg-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-slate-950 shadow"
            >
              Save Activity
            </button>
          </div>
        </form>
      ) : (
        <button
          onClick={() => setIsAddingCustom(true)}
          className="w-full py-2.5 rounded-xl bg-slate-950 hover:bg-slate-850 border border-dashed border-slate-800 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition flex items-center justify-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Custom Activity to Day {activeDay}</span>
        </button>
      )}

    </div>
  );
};
