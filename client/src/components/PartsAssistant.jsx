import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Send, ChevronRight, MapPin, MessageCircle, Sparkles, EyeOff, Move } from 'lucide-react';
import axios from 'axios';
import { getAssistantReply } from '../utils/assistantEngine';
import { useSavedVehicle, formatVehicleLabel } from '../data/vehicles';

const AutoBotMascot = ({ size = 56 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="helmetGrad" x1="14" y1="8" x2="66" y2="54" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#EF4444" />
        <stop offset="55%" stopColor="#CC0000" />
        <stop offset="100%" stopColor="#7F1D1D" />
      </linearGradient>
      <linearGradient id="bodySuitGrad" x1="24" y1="48" x2="56" y2="74" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#1E293B" />
        <stop offset="100%" stopColor="#090D16" />
      </linearGradient>
    </defs>

    {/* Soft ground shadow */}
    <ellipse cx="40" cy="75" rx="18" ry="3.5" fill="black" fillOpacity="0.32" />

    {/* Antenna */}
    <line x1="40" y1="6" x2="40" y2="12" stroke="#E2E8F0" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="40" cy="5" r="3" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.2" />

    {/* Compact torso & racing suit */}
    <rect x="26" y="48" width="28" height="20" rx="9" fill="url(#bodySuitGrad)" stroke="#FFFFFF" strokeWidth="1.5" />
    {/* Racing stripe */}
    <path d="M35 50H45L43 66H37L35 50Z" fill="#CC0000" />
    {/* BA chest emblem */}
    <circle cx="40" cy="57" r="3.5" fill="#0F172A" stroke="#F8FAFC" strokeWidth="1" />

    {/* Left & right arms */}
    <rect x="17" y="51" width="8" height="12" rx="4" fill="#E2E8F0" stroke="#0F172A" strokeWidth="1.2" />
    <rect x="55" y="51" width="8" height="12" rx="4" fill="#E2E8F0" stroke="#0F172A" strokeWidth="1.2" />

    {/* Boots */}
    <rect x="28" y="65" width="9" height="7" rx="3.5" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.2" />
    <rect x="43" y="65" width="9" height="7" rx="3.5" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.2" />

    {/* Ear comms / turbo pods */}
    <rect x="11" y="24" width="7" height="16" rx="3.5" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.5" />
    <circle cx="14.5" cy="32" r="2" fill="#EF4444" />
    <rect x="62" y="24" width="7" height="16" rx="3.5" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.5" />
    <circle cx="65.5" cy="32" r="2" fill="#EF4444" />

    {/* Racing helmet outer shell */}
    <rect x="16" y="11" width="48" height="40" rx="18" fill="url(#helmetGrad)" stroke="#FFFFFF" strokeWidth="1.8" />
    {/* White motorsport crest */}
    <path d="M36 11.5H44L42.5 18H37.5L36 11.5Z" fill="#FFFFFF" />

    {/* Dark visor */}
    <rect x="22" y="20" width="36" height="24" rx="10" fill="#090D16" stroke="#334155" strokeWidth="1.2" />

    {/* Glowing expressive eyes */}
    <g className="mascot-eye">
      <rect x="28.5" y="27" width="7" height="10" rx="3.5" fill="#EF4444" />
      <circle cx="31" cy="29.5" r="1.5" fill="#FFFFFF" />
    </g>
    <g className="mascot-eye">
      <rect x="44.5" y="27" width="7" height="10" rx="3.5" fill="#EF4444" />
      <circle cx="47" cy="29.5" r="1.5" fill="#FFFFFF" />
    </g>
  </svg>
);

const QUICK_CARDS = [
  {
    title: 'Store Address & Timings',
    subtitle: '428 Lamington Rd, Opera House',
    query: 'What is your store address and opening timings?',
    recommended: false,
  },
  {
    title: 'Check Part Availability & Fitment',
    subtitle: 'Honda, BMW & Mercedes OEM parts',
    query: 'Do you have brake pads and air filter for Honda City?',
    recommended: true,
  },
  {
    title: 'Upload RC / Part Photo or Workshop Bulk',
    subtitle: 'Skip 17-digit VIN or request trade quote',
    query: 'Can I upload RC photo or request workshop bulk pricing?',
    recommended: false,
  },
];

const ASSISTANT_POSITION_KEY = 'beena-auto-assistant-position';

const clampAssistantPosition = (left, top, width = 180, height = 70) => {
  const margin = 8;
  return {
    left: Math.min(Math.max(left, margin), Math.max(margin, window.innerWidth - width - margin)),
    top: Math.min(Math.max(top, margin), Math.max(margin, window.innerHeight - height - margin)),
  };
};

const saveAssistantPosition = (next) => {
  try {
    window.localStorage.setItem(ASSISTANT_POSITION_KEY, JSON.stringify(next));
  } catch {
    // The widget remains movable when storage is unavailable.
  }
};

const PartsAssistant = () => {
  const savedVehicle = useSavedVehicle();
  const [isOpen, setIsOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'bot',
      text: "Hi! I'm Beena Auto's Parts Assistant. Ask me for part availability, compatible Honda / BMW / Mercedes models, our Lamington Road address, or timings.",
    },
  ]);
  const endRef = useRef(null);
  const msgCounterRef = useRef(1);
  const floatingButtonRef = useRef(null);
  const dragRef = useRef(null);
  const suppressClickRef = useRef(false);
  const [position, setPosition] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const readSavedPosition = () => {
      try {
        const saved = JSON.parse(window.localStorage.getItem(ASSISTANT_POSITION_KEY) || 'null');
        if (Number.isFinite(saved?.left) && Number.isFinite(saved?.top)) {
          return { left: saved.left, top: saved.top };
        }
      } catch {
        // Ignore unavailable or invalid stored preferences.
      }
      return null;
    };

    const frame = window.requestAnimationFrame(() => {
      const rect = floatingButtonRef.current?.getBoundingClientRect();
      const saved = readSavedPosition();
      const left = saved?.left ?? 16;
      const top = saved?.top ?? window.innerHeight - (rect?.height || 70) - 24;
      setPosition(clampAssistantPosition(left, top, rect?.width, rect?.height));
    });

    const handleResize = () => {
      const rect = floatingButtonRef.current?.getBoundingClientRect();
      setPosition((current) => {
        if (!current) return current;
        return clampAssistantPosition(current.left, current.top, rect?.width, rect?.height);
      });
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, thinking]);

  const sendQuery = async (rawQuery) => {
    const text = rawQuery.trim();
    if (!text || thinking) return;

    msgCounterRef.current += 1;
    const userMsg = { id: `u-${msgCounterRef.current}`, role: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setThinking(true);

    // Local catalog & store reply is instant and always reliable
    const localReply = getAssistantReply(text, savedVehicle);

    try {
      const res = await axios.post(
        '/api/chat',
        {
          message: text,
          savedVehicle: savedVehicle ? formatVehicleLabel(savedVehicle) : null,
        },
        { timeout: 6000 }
      );

      if (res.data && !res.data.fallback && res.data.reply) {
        msgCounterRef.current += 1;
        setMessages((prev) => [
          ...prev,
          {
            id: `b-${msgCounterRef.current}`,
            role: 'bot',
            text: res.data.reply,
            products: localReply.products,
            actions: localReply.actions,
          },
        ]);
        setThinking(false);
        return;
      }
    } catch {
      // Fallback cleanly to built-in catalog & store engine
    }

    msgCounterRef.current += 1;
    setMessages((prev) => [
      ...prev,
      {
        id: `b-${msgCounterRef.current}`,
        role: 'bot',
        ...localReply,
      },
    ]);
    setThinking(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendQuery(input);
  };

  const handlePointerDown = (event) => {
    if (!event.isPrimary || (event.pointerType === 'mouse' && event.button !== 0)) return;
    const rect = event.currentTarget.getBoundingClientRect();
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
      moved: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - drag.startX;
    const deltaY = event.clientY - drag.startY;
    if (!drag.moved && Math.hypot(deltaX, deltaY) < 5) return;

    drag.moved = true;
    setIsDragging(true);
    setPosition(clampAssistantPosition(
      drag.left + deltaX,
      drag.top + deltaY,
      drag.width,
      drag.height,
    ));
  };

  const handlePointerEnd = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    dragRef.current = null;
    setIsDragging(false);
    if (!drag.moved) return;

    suppressClickRef.current = true;
    const next = clampAssistantPosition(
      drag.left + event.clientX - drag.startX,
      drag.top + event.clientY - drag.startY,
      drag.width,
      drag.height,
    );
    setPosition(next);
    saveAssistantPosition(next);
  };

  const handleFloatingClick = () => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }
    if (isHidden) {
      setIsHidden(false);
      setIsOpen(true);
    } else {
      setIsOpen((open) => !open);
    }
  };

  const handleFloatingKeyDown = (event) => {
    const movement = {
      ArrowUp: [0, -12],
      ArrowDown: [0, 12],
      ArrowLeft: [-12, 0],
      ArrowRight: [12, 0],
    }[event.key];
    if (!movement) return;

    event.preventDefault();
    const rect = floatingButtonRef.current?.getBoundingClientRect();
    const start = position || { left: rect?.left || 16, top: rect?.top || 16 };
    const next = clampAssistantPosition(
      start.left + movement[0],
      start.top + movement[1],
      rect?.width,
      rect?.height,
    );
    setPosition(next);
    saveAssistantPosition(next);
  };

  const floatingStyle = position
    ? { left: `${position.left}px`, top: `${position.top}px` }
    : undefined;
  const floatingClass = position
    ? 'fixed z-[60] flex flex-col items-start'
    : 'fixed bottom-5 left-4 sm:bottom-6 sm:left-6 z-[60] flex flex-col items-start';
  const drawerStyle = position
    ? (() => {
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        const drawerWidth = Math.min(390, viewportWidth - 32);
        const left = Math.min(Math.max(16, position.left), viewportWidth - drawerWidth - 16);
        const handleHeight = 70;
        const spaceAbove = Math.max(16, position.top - 12);
        const spaceBelow = Math.max(16, viewportHeight - position.top - handleHeight - 12);
        const openBelow = spaceBelow > spaceAbove;
        return {
          position: 'fixed',
          left: `${left}px`,
          width: `min(390px, calc(100vw - 2rem))`,
          maxHeight: `${Math.min(viewportHeight * 0.76, Math.max(spaceAbove, spaceBelow))}px`,
          ...(openBelow
            ? { top: `${position.top + handleHeight + 12}px` }
            : { bottom: `${viewportHeight - position.top + 12}px` }),
        };
      })()
    : undefined;

  if (isHidden) {
    return (
      <div className={floatingClass} style={floatingStyle}>
        <button
          type="button"
          ref={floatingButtonRef}
          onClick={handleFloatingClick}
          onKeyDown={handleFloatingKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          aria-label="Show Beena Auto AI Parts Assistant. Drag to move; use arrow keys to reposition."
          title="Drag to move · Click to open"
          style={{ touchAction: 'none' }}
          className={`bg-zinc-900 hover:bg-black text-white border border-white/15 px-3.5 py-2 rounded-full shadow-xl text-xs font-bold flex items-center gap-2 transition-colors ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        >
          <Sparkles size={14} className="text-[#e32636]" aria-hidden="true" />
          <span>Beena AI</span>
        </button>
      </div>
    );
  }

  return (
    <div className={floatingClass} style={floatingStyle}>
      {/* Assistant Drawer */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Beena Auto AI Parts Assistant"
          style={drawerStyle}
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[390px] max-h-[76vh] bg-zinc-950/95 backdrop-blur-xl text-white border border-white/15 rounded-3xl shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="px-5 py-4 bg-gradient-to-r from-zinc-900 via-zinc-900 to-[#3a070b] border-b border-white/10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                <AutoBotMascot size={36} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold text-white truncate">Beena AI</p>
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                </div>
                <p className="text-[11px] text-gray-400 truncate">
                  {savedVehicle ? `Car: ${formatVehicleLabel(savedVehicle)}` : 'Parts & Store Assistant'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close AI Assistant"
              className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          {/* Conversation & Quick Cards */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs">
            {/* Messages */}
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-4 py-3 leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-[#cc0000] text-white rounded-br-sm font-medium'
                      : 'bg-white/[0.07] text-gray-100 border border-white/10 rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>

                {/* Matched Products Cards */}
                {msg.products && msg.products.length > 0 && (
                  <div className="mt-2 w-full space-y-1.5">
                    {msg.products.map((p) => (
                      <Link
                        key={p.id}
                        to={`/products/${p.id}`}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 hover:border-[#cc0000]/60 transition-all"
                      >
                        <div className="min-w-0">
                          <p className="font-bold text-white truncate">{p.name}</p>
                          <p className="text-[10px] text-gray-400 truncate">{p.cars}</p>
                        </div>
                        <ChevronRight size={14} className="text-[#e32636] shrink-0" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                )}

                {/* Action Links */}
                {msg.actions && msg.actions.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {msg.actions.map((act) =>
                      act.to ? (
                        <Link
                          key={act.label}
                          to={act.to}
                          onClick={() => setIsOpen(false)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 hover:bg-[#cc0000] text-white text-[11px] font-semibold border border-white/10 transition-colors"
                        >
                          <span>{act.label}</span>
                          <ChevronRight size={12} aria-hidden="true" />
                        </Link>
                      ) : (
                        <a
                          key={act.label}
                          href={act.href}
                          target={act.href.startsWith('http') ? '_blank' : undefined}
                          rel={act.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 hover:bg-[#25D366] text-white text-[11px] font-semibold border border-white/10 transition-colors"
                        >
                          {act.href.includes('maps.google') && <MapPin size={11} aria-hidden="true" />}
                          {act.href.includes('wa.me') && <MessageCircle size={11} aria-hidden="true" />}
                          <span>{act.label}</span>
                        </a>
                      )
                    )}
                  </div>
                )}
              </div>
            ))}

            {/* Quick-Tap Prompt Cards (shown before user starts typing) */}
            {messages.length === 1 && (
              <div className="space-y-2 pt-1">
                {QUICK_CARDS.map((card) => (
                  <button
                    key={card.title}
                    type="button"
                    onClick={() => sendQuery(card.query)}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 relative ${
                      card.recommended
                        ? 'bg-gradient-to-r from-[#cc0000]/20 to-zinc-900 border-[#cc0000]/60 hover:border-[#e32636]'
                        : 'bg-white/[0.05] border-white/10 hover:bg-white/[0.1] hover:border-white/25'
                    }`}
                  >
                    {card.recommended && (
                      <span className="absolute -top-2 right-3 bg-emerald-500 text-zinc-950 text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full">
                        Recommended
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="font-bold text-white text-xs">{card.title}</p>
                      <p className="text-[11px] text-gray-400 font-light mt-0.5 truncate">{card.subtitle}</p>
                    </div>
                    <ChevronRight size={15} className="text-gray-400 shrink-0" aria-hidden="true" />
                  </button>
                ))}
              </div>
            )}

            {thinking && (
              <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-white/[0.07] border border-white/10 text-gray-300">
                <span className="w-1.5 h-1.5 rounded-full bg-[#e32636] animate-pulse" />
                <span>Checking catalog...</span>
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Input + Hide footer */}
          <div className="p-3 bg-zinc-900/90 border-t border-white/10">
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask part, car model, or address..."
                aria-label="Ask Beena Auto AI Assistant"
                className="flex-1 bg-white/10 text-white placeholder-gray-400 text-xs px-3.5 py-2.5 rounded-xl border border-white/15 focus:outline-none focus:border-[#cc0000]"
              />
              <button
                type="submit"
                disabled={!input.trim() || thinking}
                aria-label="Send message"
                className="bg-[#cc0000] hover:bg-[#aa0000] disabled:opacity-40 text-white p-2.5 rounded-xl transition-colors shrink-0"
              >
                <Send size={16} aria-hidden="true" />
              </button>
            </form>
            <div className="flex justify-end mt-2">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  setIsHidden(true);
                }}
                className="inline-flex items-center gap-1 text-[10px] text-gray-400 hover:text-white transition-colors"
              >
                <EyeOff size={11} aria-hidden="true" />
                <span>Hide Beena AI</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Mascot Trigger */}
      <button
        type="button"
        ref={floatingButtonRef}
        onClick={handleFloatingClick}
        onKeyDown={handleFloatingKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        aria-label={isOpen ? 'Close Beena Auto AI Parts Assistant' : 'Open Beena Auto AI Parts Assistant'}
        aria-description="Drag to move. Use the arrow keys to reposition."
        title="Drag to move · Click to open"
        style={{ touchAction: 'none' }}
        className={`group relative flex items-center gap-2 focus:outline-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
      >
        <span className="transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1 drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]">
          <AutoBotMascot size={62} />
        </span>
        {!isOpen && (
          <span className="hidden sm:inline-flex items-center gap-1.5 bg-zinc-900/90 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1.5 rounded-full border border-white/15 shadow-lg group-hover:border-[#cc0000] transition-colors">
            <span className="w-1.5 h-1.5 rounded-full bg-[#e32636] animate-pulse" />
            Ask Beena AI
            <Move size={11} className="text-gray-400" aria-hidden="true" />
          </span>
        )}
      </button>
    </div>
  );
};

export default PartsAssistant;
