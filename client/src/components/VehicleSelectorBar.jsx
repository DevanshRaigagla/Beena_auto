import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Car, ChevronRight, ChevronDown, RotateCcw, Check } from 'lucide-react';
import {
  VEHICLE_CATALOG,
  useSavedVehicle,
  saveVehicle,
  clearSavedVehicle,
} from '../data/vehicles';

const CustomDropdown = ({
  id,
  label,
  stepNum,
  placeholder,
  value,
  options,
  disabled,
  isOpen,
  onToggle,
  onSelect,
  isHero,
}) => {
  return (
    <div className="relative w-full">
      <button
        id={id}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={label}
        onClick={onToggle}
        className={`w-full text-left rounded-xl px-3.5 py-2.5 border transition-all flex items-center justify-between gap-2 ${
          isHero
            ? disabled
              ? 'bg-white/[0.04] border-white/10 text-white/35 cursor-not-allowed'
              : isOpen
                ? 'bg-zinc-800 border-[#e32636] text-white shadow-lg shadow-black/40'
                : 'bg-white/[0.08] hover:bg-white/[0.12] border-white/15 hover:border-white/30 text-white cursor-pointer'
            : disabled
              ? 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed'
              : isOpen
                ? 'bg-white border-primary text-secondary ring-2 ring-primary/15 shadow-sm'
                : 'bg-gray-50 hover:bg-white border-gray-200 hover:border-gray-300 text-secondary cursor-pointer'
        }`}
      >
        <div className="min-w-0 flex-1">
          <span
            className={`block text-[9px] font-bold uppercase tracking-wider leading-none mb-1 ${
              isHero
                ? value
                  ? 'text-[#e32636]'
                  : disabled
                    ? 'text-white/30'
                    : 'text-gray-400'
                : value
                  ? 'text-primary'
                  : 'text-gray-400'
            }`}
          >
            {stepNum}. {label}
          </span>
          <span
            className={`block text-xs font-semibold truncate ${
              value
                ? isHero ? 'text-white' : 'text-secondary'
                : isHero
                  ? disabled ? 'text-white/35' : 'text-gray-300'
                  : 'text-gray-400'
            }`}
          >
            {value || placeholder}
          </span>
        </div>
        <ChevronDown
          size={15}
          aria-hidden="true"
          className={`shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''} ${
            disabled
              ? isHero ? 'text-white/25' : 'text-gray-300'
              : isHero ? 'text-white/75' : 'text-gray-500'
          }`}
        />
      </button>

      {isOpen && !disabled && (
        <ul
          role="listbox"
          aria-label={label}
          className={`absolute left-0 right-0 mt-1.5 z-50 max-h-56 overflow-y-auto rounded-xl border py-1.5 shadow-2xl ${
            isHero
              ? 'bg-zinc-900/95 backdrop-blur-xl border-white/15 text-white'
              : 'bg-white border-gray-200 text-secondary'
          }`}
        >
          {options.map((opt) => {
            const active = value === opt;
            return (
              <li key={opt} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => onSelect(opt)}
                  className={`w-full text-left px-3.5 py-2.5 text-xs font-medium flex items-center justify-between gap-2 transition-colors ${
                    isHero
                      ? active
                        ? 'bg-[#cc0000]/25 text-white font-bold'
                        : 'text-gray-200 hover:bg-white/10 hover:text-white'
                      : active
                        ? 'bg-primary/10 text-primary font-bold'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-secondary'
                  }`}
                >
                  <span className="truncate">{opt}</span>
                  {active && (
                    <Check
                      size={14}
                      aria-hidden="true"
                      className={isHero ? 'text-[#e32636] shrink-0' : 'text-primary shrink-0'}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

const VehicleSelectorBar = ({ variant = 'hero', targetPath = '/products', onSelect }) => {
  const navigate = useNavigate();
  const savedVehicle = useSavedVehicle();
  const [draft, setDraft] = useState(null);
  const [openIndex, setOpenIndex] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpenIndex(null);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpenIndex(null);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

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
    setOpenIndex(1);
  };

  const handleModelChange = (val) => {
    setDraft({ brand, model: val, generation: '', engine: '' });
    setOpenIndex(2);
  };

  const handleGenerationChange = (val) => {
    setDraft({ brand, model, generation: val, engine: '' });
    setOpenIndex(3);
  };

  const handleEngineChange = (val) => {
    setDraft({ brand, model, generation, engine: val });
    setOpenIndex(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!brand) return;
    setOpenIndex(null);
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
    setOpenIndex(null);
    clearSavedVehicle();
    if (onSelect) onSelect(null);
  };

  const isHero = variant === 'hero';

  const steps = [
    {
      id: 'vehicle-brand',
      stepNum: '01',
      label: 'Brand',
      placeholder: 'Select Brand',
      value: brand,
      onChange: handleBrandChange,
      options: brands,
      disabled: false,
    },
    {
      id: 'vehicle-model',
      stepNum: '02',
      label: 'Model',
      placeholder: 'Select Model',
      value: model,
      onChange: handleModelChange,
      options: models,
      disabled: !brand,
    },
    {
      id: 'vehicle-gen',
      stepNum: '03',
      label: 'Gen / Year',
      placeholder: 'Select Year',
      value: generation,
      onChange: handleGenerationChange,
      options: generations,
      disabled: !model,
    },
    {
      id: 'vehicle-engine',
      stepNum: '04',
      label: 'Engine',
      placeholder: 'Select Variant',
      value: engine,
      onChange: handleEngineChange,
      options: engines,
      disabled: !generation,
    },
  ];

  return (
    <form
      ref={containerRef}
      onSubmit={handleSubmit}
      aria-label="Find Your Car"
      className={
        isHero
          ? 'w-full bg-zinc-900/90 backdrop-blur-xl border border-white/15 border-t-2 border-t-[#cc0000] rounded-2xl p-5 sm:p-6 shadow-2xl'
          : 'w-full bg-white border border-gray-200 rounded-2xl p-4 sm:p-5 shadow-sm'
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#cc0000]/20 text-[#e32636] border border-[#cc0000]/30">
            <Car size={15} aria-hidden="true" />
          </span>
          <div>
            <span
              className={`block text-xs font-bold uppercase tracking-widest leading-tight ${
                isHero ? 'text-white' : 'text-secondary'
              }`}
            >
              Find Your Car
            </span>
            {isHero && (
              <span className="block text-[11px] text-gray-400 font-light">
                Select your vehicle to filter exact OEM parts
              </span>
            )}
          </div>
          {!isHero && (
            <span className="text-[11px] font-light text-gray-500 hidden sm:inline">
              — Filter catalog to compatible OEM parts
            </span>
          )}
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
            Reset
          </button>
        )}
      </div>

      <div
        className={
          isHero
            ? 'grid grid-cols-2 gap-2.5'
            : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 items-center'
        }
      >
        {steps.map((step, idx) => (
          <CustomDropdown
            key={step.id}
            {...step}
            isHero={isHero}
            isOpen={openIndex === idx}
            onToggle={() => setOpenIndex(openIndex === idx ? null : idx)}
            onSelect={step.onChange}
          />
        ))}

        <button
          type="submit"
          disabled={!brand}
          className={`${
            isHero ? 'col-span-2 mt-1 py-3.5' : 'w-full sm:col-span-2 lg:col-span-1 py-3.5'
          } rounded-xl font-bold text-xs uppercase tracking-wider px-4 flex items-center justify-center gap-1.5 transition-all ${
            brand
              ? 'bg-[#cc0000] hover:bg-[#aa0000] text-white shadow-lg shadow-[#cc0000]/30 cursor-pointer'
              : isHero
                ? 'bg-white/10 text-white/45 border border-white/10 cursor-not-allowed'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          <span>{brand ? (hasSaved ? 'Update & Filter Parts' : 'Find Compatible Parts') : 'Select Brand First'}</span>
          <ChevronRight size={15} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
};

export default VehicleSelectorBar;
