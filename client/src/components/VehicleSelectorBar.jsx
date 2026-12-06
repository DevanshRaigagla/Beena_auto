import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Car, ChevronRight, RotateCcw } from 'lucide-react';
import {
  VEHICLE_CATALOG,
  useSavedVehicle,
  saveVehicle,
  clearSavedVehicle,
} from '../data/vehicles';

const VehicleSelectorBar = ({ variant = 'hero', targetPath = '/products', onSelect }) => {
  const navigate = useNavigate();
  const savedVehicle = useSavedVehicle();
  const [draft, setDraft] = useState(null);

  const brand = draft ? draft.brand : savedVehicle?.brand || '';
  const model = draft ? draft.model : savedVehicle?.model || '';
  const generation = draft ? draft.generation : savedVehicle?.generation || '';
  const engine = draft ? draft.engine : savedVehicle?.engine || '';
  const hasSaved = Boolean(savedVehicle?.brand);

  const brands = Object.keys(VEHICLE_CATALOG);
  const models = brand && VEHICLE_CATALOG[brand] ? Object.keys(VEHICLE_CATALOG[brand]) : [];
  const generations =
    brand && model && VEHICLE_CATALOG[brand]?.[model]
      ? Object.keys(VEHICLE_CATALOG[brand][model].generations)
      : [];
  const engines =
    brand && model && generation && VEHICLE_CATALOG[brand]?.[model]?.generations?.[generation]
      ? VEHICLE_CATALOG[brand][model].generations[generation]
      : [];

  const handleBrandChange = (val) => {
    setDraft({ brand: val, model: '', generation: '', engine: '' });
  };

  const handleModelChange = (val) => {
    setDraft({ brand, model: val, generation: '', engine: '' });
  };

  const handleGenerationChange = (val) => {
    setDraft({ brand, model, generation: val, engine: '' });
  };

  const handleEngineChange = (val) => {
    setDraft({ brand, model, generation, engine: val });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!brand) return;
    const selection = {
      brand,
      model: model || undefined,
      generation: generation || undefined,
      engine: engine || undefined,
      modelId: model ? VEHICLE_CATALOG[brand]?.[model]?.modelId : undefined,
    };
    saveVehicle(selection);
    setDraft(null);
    if (onSelect) {
      onSelect(selection);
    } else {
      navigate(targetPath);
    }
  };

  const handleReset = () => {
    setDraft(null);
    clearSavedVehicle();
    if (onSelect) onSelect(null);
  };

  const isHero = variant === 'hero';
  const selectClass = isHero
    ? 'w-full bg-white/10 text-white border border-white/20 rounded-xl px-3 py-2.5 text-xs font-medium focus:outline-none focus:border-primary disabled:opacity-40 cursor-pointer [&>option]:bg-slate-900 [&>option]:text-white'
    : 'w-full bg-gray-50 text-secondary border border-gray-200 rounded-xl px-3 py-2.5 text-xs font-medium focus:outline-none focus:border-primary disabled:opacity-40 cursor-pointer';

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Find Your Car"
      className={
        isHero
          ? 'w-full bg-black/65 backdrop-blur-md border border-white/15 rounded-2xl p-4 sm:p-5 shadow-2xl'
          : 'w-full bg-white border border-gray-200 rounded-2xl p-4 sm:p-5 shadow-sm'
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-primary/20 text-[#e32636]">
            <Car size={14} aria-hidden="true" />
          </span>
          <span
            className={`text-xs font-bold uppercase tracking-widest ${
              isHero ? 'text-white' : 'text-secondary'
            }`}
          >
            Find Your Car
          </span>
          <span className={`text-[11px] font-light hidden sm:inline ${isHero ? 'text-gray-400' : 'text-gray-500'}`}>
            — Save your vehicle to filter compatible OEM parts across the catalog
          </span>
        </div>

        {(brand || hasSaved) && (
          <button
            type="button"
            onClick={handleReset}
            className={`inline-flex items-center gap-1 text-[11px] font-semibold transition-colors ${
              isHero ? 'text-gray-300 hover:text-white' : 'text-gray-500 hover:text-primary'
            }`}
          >
            <RotateCcw size={12} aria-hidden="true" />
            Reset Car
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 items-center">
        <select
          value={brand}
          onChange={(e) => handleBrandChange(e.target.value)}
          aria-label="Select Brand"
          className={selectClass}
        >
          <option value="">1. Brand (e.g. Honda)</option>
          {brands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>

        <select
          value={model}
          onChange={(e) => handleModelChange(e.target.value)}
          disabled={!brand}
          aria-label="Select Model"
          className={selectClass}
        >
          <option value="">2. Model (e.g. City)</option>
          {models.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>

        <select
          value={generation}
          onChange={(e) => handleGenerationChange(e.target.value)}
          disabled={!model}
          aria-label="Select Generation or Year"
          className={selectClass}
        >
          <option value="">3. Gen / Year (e.g. 4th Gen)</option>
          {generations.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>

        <select
          value={engine}
          onChange={(e) => handleEngineChange(e.target.value)}
          disabled={!generation}
          aria-label="Select Engine or Transmission"
          className={selectClass}
        >
          <option value="">4. Engine / Trans (e.g. i-VTEC CVT)</option>
          {engines.map((eng) => (
            <option key={eng} value={eng}>
              {eng}
            </option>
          ))}
        </select>

        <button
          type="submit"
          disabled={!brand}
          className="w-full bg-primary hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-lg shadow-primary/20"
        >
          <span>{hasSaved ? 'Update & Filter' : 'Find Parts'}</span>
          <ChevronRight size={15} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
};

export default VehicleSelectorBar;
