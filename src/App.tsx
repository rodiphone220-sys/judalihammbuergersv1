import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home as HomeIcon, 
  Menu as MenuIcon, 
  ShoppingCart, 
  MapPin, 
  Plus, 
  Minus, 
  Trash2, 
  Instagram, 
  Facebook, 
  MessageCircle,
  Clock,
  Phone
} from 'lucide-react';
import { MENU_DATA, MenuItem, CartItem } from './types';
import { ChatBot } from './components/ChatBot';
import { WhatsAppButton } from './components/WhatsAppButton';

// --- Components ---

const Navbar = ({ activeTab, setActiveTab, cartCount }: { 
  activeTab: string, 
  setActiveTab: (tab: string) => void,
  cartCount: number 
}) => {
  const tabs = [
    { id: 'home', icon: HomeIcon, label: 'Inicio' },
    { id: 'menu', icon: MenuIcon, label: 'Menú' },
    { id: 'cart', icon: ShoppingCart, label: 'Carrito', badge: cartCount },
    { id: 'location', icon: MapPin, label: 'Ubicación' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-black/90 backdrop-blur-md border-t border-neon-red/30 z-50 pb-safe">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`relative flex flex-col items-center justify-center w-full h-full transition-colors select-none ${
              activeTab === tab.id ? 'text-neon-red' : 'text-gray-500'
            }`}
          >
            <tab.icon size={24} className={activeTab === tab.id ? 'neon-text' : ''} />
            <span className="text-[10px] mt-1 font-medium uppercase tracking-wider">{tab.label}</span>
            {tab.badge !== undefined && tab.badge > 0 && (
              <span className="absolute top-2 right-1/2 translate-x-4 bg-neon-red text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                {tab.badge}
              </span>
            )}
            {activeTab === tab.id && (
              <motion.div 
                layoutId="nav-indicator"
                className="absolute -top-[1px] w-12 h-[2px] bg-neon-red neon-shadow"
              />
            )}
          </button>
        ))}
      </div>
    </nav>
  );
};

const Home = ({ onGoToMenu }: { onGoToMenu: () => void }) => (
  <div className="flex flex-col gap-8 pb-24">
    {/* Hero Section */}
    <section className="relative h-[70dvh] flex items-center justify-center overflow-hidden">
      <img 
        src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=1000" 
        alt="Premium Burger" 
        className="absolute inset-0 w-full h-full object-cover opacity-60 scale-110"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      
      <div className="relative z-10 text-center px-6">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-8xl mb-4 neon-text"
        >
          Judali <br /> <span className="text-white">Burgers</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-300 mb-8 max-w-xs mx-auto font-medium tracking-wide"
        >
          Sabor legendario, actitud rockera. Las mejores hamburguesas de la región.
        </motion.p>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onGoToMenu}
          className="bg-neon-red text-white px-8 py-4 rounded-full font-black uppercase tracking-widest neon-shadow"
        >
          Ver Menú
        </motion.button>
      </div>
    </section>

    {/* Promos Section */}
    <section className="px-6">
      <h2 className="text-2xl mb-4 flex items-center gap-2">
        <span className="w-8 h-[2px] bg-neon-red" />
        Promos del Día
      </h2>
      <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 -mx-6 px-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="min-w-[280px] bg-dark-card rounded-2xl overflow-hidden neon-border">
            <div className="h-40 bg-gray-800 relative">
              <img 
                src={`https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&q=80&w=400&sig=${i}`} 
                alt="Promo" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-2 right-2 bg-neon-red text-white text-xs font-bold px-2 py-1 rounded">
                -20% OFF
              </div>
            </div>
            <div className="p-4">
              <h3 className="text-lg">Combo Rocker {i}</h3>
              <p className="text-gray-400 text-sm">Burger + Papas + Soda</p>
              <div className="mt-2 text-neon-red font-bold">$189.00</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

const Menu = ({ onAddToCart }: { onAddToCart: (item: MenuItem) => void }) => {
  const categories = useMemo(() => 
    Array.from(new Set(MENU_DATA.map(item => item.category))),
  []);

  const scrollToCategory = (category: string) => {
    const element = document.getElementById(`category-${category}`);
    if (element) {
      const offset = 140; // Adjust for sticky headers
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="pt-20 pb-24">
      {/* Sticky Category Header */}
      <div className="sticky top-16 z-40 bg-black/80 backdrop-blur-md border-b border-gray-900 py-4 px-6 -mx-6 mb-8">
        <div className="flex gap-3 overflow-x-auto no-scrollbar px-6 snap-x snap-mandatory">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => scrollToCategory(cat)}
              className="px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest whitespace-nowrap bg-dark-card text-gray-400 border border-gray-800 hover:border-neon-red hover:text-white transition-all active:scale-95 snap-center"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="px-6">
        <h1 className="text-5xl font-black mb-12 neon-text tracking-tighter uppercase italic">
          The Menu <span className="text-white">of Rock</span>
        </h1>
        
        {categories.map((cat) => (
          <section key={cat} id={`category-${cat}`} className="mb-16 scroll-mt-40">
            <h2 className="text-2xl font-black text-neon-red mb-8 tracking-widest uppercase flex items-center gap-4">
              <span className="h-px flex-1 bg-gradient-to-r from-neon-red to-transparent"></span>
              {cat}
              <span className="h-px flex-1 bg-gradient-to-l from-neon-red to-transparent"></span>
            </h2>

            <div className="grid grid-cols-1 gap-4">
              {MENU_DATA.filter(item => item.category === cat).map((item) => (
                <div 
                  key={item.id} 
                  className="bg-gray-900/50 rounded-2xl overflow-hidden flex border border-gray-800/50 hover:border-neon-red/50 transition-colors group relative"
                >
                  {/* Image Placeholder/Space */}
                  <div className="w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 overflow-hidden bg-gray-800">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-4 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="text-base font-bold text-white uppercase tracking-tight leading-tight">
                          {item.name}
                        </h3>
                        <span className="text-neon-red font-black text-lg">
                          ${item.price}
                        </span>
                      </div>
                      <p className="text-gray-400 text-xs mt-1 line-clamp-2 font-medium">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex justify-end mt-2">
                      <button 
                        onClick={() => onAddToCart(item)}
                        className="bg-neon-red text-white p-2 rounded-xl hover:scale-110 active:scale-90 transition-all shadow-lg shadow-neon-red/20"
                      >
                        <Plus size={20} strokeWidth={3} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

const Cart = ({ cart, updateQuantity, removeFromCart }: { 
  cart: CartItem[], 
  updateQuantity: (id: string, delta: number, modifier?: string) => void,
  removeFromCart: (id: string, modifier?: string) => void
}) => {
  const total = useMemo(() => cart.reduce((acc, item) => acc + (item.price * item.quantity), 0), [cart]);

  const handleWhatsApp = () => {
    if (cart.length === 0) return;

    let mensaje = "🎸 *ORDEN - JUDALI ROCK*%0A";
    mensaje += "--------------------------%0A";
    let totalAcumulado = 0;

    cart.forEach(item => {
      const subtotal = item.price * item.quantity;
      totalAcumulado += subtotal;
      const modifierText = item.selectedModifier ? ` (${item.selectedModifier})` : "";
      mensaje += `• *${item.quantity}x* ${item.name}${modifierText} - $${subtotal}%0A`;
    });

    mensaje += "--------------------------%0A";
    mensaje += `*TOTAL: $${totalAcumulado}*%0A%0A`;
    mensaje += "📍 *¿Me confirman tiempo de entrega?*";

    const numeroTelefono = "5217820000000"; // Sustituye por el número real del local
    window.open(`https://wa.me/${numeroTelefono}?text=${mensaje}`, '_blank');
  };

  if (cart.length === 0) {
    return (
      <div className="h-screen flex flex-col items-center justify-center px-6 text-center">
        <div className="w-24 h-24 bg-dark-card rounded-full flex items-center justify-center mb-6 neon-border">
          <ShoppingCart size={40} className="text-gray-700" />
        </div>
        <h2 className="text-2xl mb-2">Tu carrito está vacío</h2>
        <p className="text-gray-500 mb-8 italic">Tu carrito tiene hambre...</p>
      </div>
    );
  }

  return (
    <div className="pt-20 px-6 pb-32">
      <h2 className="text-2xl font-black text-white uppercase mb-6 border-l-4 border-neon-red pl-3">
        Tu Selección
      </h2>
      
      <div className="space-y-4 mb-8">
        {cart.map((item, index) => (
          <div key={`${item.id}-${item.selectedModifier || 'none'}`} className="flex justify-between items-center bg-dark-card p-4 rounded-xl border border-gray-900">
            <div className="flex gap-4 items-center">
              <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" referrerPolicy="no-referrer" />
              <div>
                <h4 className="font-bold text-white text-sm leading-tight">
                  {item.name}
                  {item.selectedModifier && <span className="block text-[10px] text-gray-400 uppercase tracking-tighter">Salsa: {item.selectedModifier}</span>}
                </h4>
                <p className="text-neon-red text-xs font-bold">$${item.price} x {item.quantity}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-black rounded-lg p-1 border border-gray-800">
                <button onClick={() => updateQuantity(item.id, -1, item.selectedModifier)} className="p-1 text-gray-400 hover:text-white">
                  {item.quantity > 1 ? <Minus size={14} /> : <Trash2 size={14} className="text-neon-red" />}
                </button>
                <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, 1, item.selectedModifier)} className="p-1 text-gray-400 hover:text-white">
                  <Plus size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-dark-card p-6 rounded-2xl border border-gray-800">
        <div className="flex justify-between items-center mb-6">
          <span className="text-gray-400 font-bold uppercase text-sm">Total a pagar:</span>
          <span className="text-3xl font-black text-neon-red neon-text">${total.toFixed(2)}</span>
        </div>
        
        <button 
          onClick={handleWhatsApp}
          className="w-full bg-neon-red hover:bg-white hover:text-neon-red text-white font-black py-4 rounded-xl uppercase tracking-widest transition-all shadow-lg shadow-neon-red/20 flex items-center justify-center gap-2"
        >
          Confirmar Pedido <MessageCircle size={20} />
        </button>
      </div>
    </div>
  );
};

const Location = () => (
  <div className="pt-20 px-6 pb-24">
    <h1 className="text-4xl mb-8 neon-text">Ubicación</h1>
    
    <div className="bg-dark-card rounded-3xl overflow-hidden mb-8 border border-gray-900">
      <div className="h-64 bg-gray-800 relative">
        {/* Placeholder for map */}
        <div className="absolute inset-0 flex items-center justify-center text-gray-600 bg-[url('https://www.google.com/maps/vt/pb=!1m4!1m3!1i13!2i3744!3i2456!2m3!1e0!2sm!3i634123456!3m8!2sen!3sus!5e1105!12m4!1e68!2m2!1sset!2sRoadmap!4e0!5m1!1e0!23i4111425')] bg-cover opacity-30">
          <MapPin size={48} className="text-neon-red neon-text" />
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl mb-2">Judali Burgers Poza Rica</h3>
        <p className="text-gray-400 text-sm mb-4">Calle 16 de Septiembre #104, Col. Obrera, Poza Rica, Ver.</p>
        
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-sm">
            <Clock size={18} className="text-neon-red" />
            <span>Lun - Dom: 2:00 PM - 11:00 PM</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Phone size={18} className="text-neon-red" />
            <span>+52 782 123 4567</span>
          </div>
        </div>
      </div>
    </div>

    <div className="flex justify-center gap-6">
      <button className="w-14 h-14 rounded-full bg-dark-card flex items-center justify-center border border-gray-800 text-gray-400 hover:text-neon-red hover:border-neon-red transition-all">
        <Instagram size={24} />
      </button>
      <button className="w-14 h-14 rounded-full bg-dark-card flex items-center justify-center border border-gray-800 text-gray-400 hover:text-neon-red hover:border-neon-red transition-all">
        <Facebook size={24} />
      </button>
    </div>
  </div>
);

const ModifierModal = ({ item, onConfirm, onCancel }: { 
  item: MenuItem, 
  onConfirm: (modifier: string) => void, 
  onCancel: () => void 
}) => {
  const [selected, setSelected] = useState(item.availableModifiers?.[0] || '');

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onCancel}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative bg-dark-card w-full max-w-sm rounded-3xl border border-neon-red/30 p-6 neon-shadow"
      >
        <h3 className="text-xl mb-2">Personaliza tus {item.name}</h3>
        <p className="text-gray-400 text-sm mb-6">Elige la salsa que más te guste:</p>
        
        <div className="grid grid-cols-1 gap-3 mb-8">
          {item.availableModifiers?.map(mod => (
            <button
              key={mod}
              onClick={() => setSelected(mod)}
              className={`py-3 px-4 rounded-xl border text-left transition-all ${
                selected === mod 
                  ? 'border-neon-red bg-neon-red/10 text-white' 
                  : 'border-gray-800 text-gray-500'
              }`}
            >
              {mod}
            </button>
          ))}
        </div>

        <div className="flex gap-3">
          <button 
            onClick={onCancel}
            className="flex-1 py-3 text-gray-500 font-bold uppercase tracking-wider"
          >
            Cancelar
          </button>
          <button 
            onClick={() => onConfirm(selected)}
            className="flex-1 bg-neon-red text-white py-3 rounded-xl font-black uppercase tracking-widest neon-shadow"
          >
            Agregar
          </button>
        </div>
      </motion.div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [modifierItem, setModifierItem] = useState<MenuItem | null>(null);

  React.useEffect(() => {
    if (modifierItem) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [modifierItem]);

  const addToCart = (item: MenuItem, modifier?: string) => {
    if (item.availableModifiers && !modifier) {
      setModifierItem(item);
      return;
    }

    setCart(prev => {
      const existing = prev.find(i => i.id === item.id && i.selectedModifier === modifier);
      if (existing) {
        return prev.map(i => (i.id === item.id && i.selectedModifier === modifier) ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1, selectedModifier: modifier }];
    });
    setModifierItem(null);
  };

  const updateQuantity = (id: string, delta: number, modifier?: string) => {
    setCart(prev => prev.map(item => {
      if (item.id === id && item.selectedModifier === modifier) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (id: string, modifier?: string) => {
    setCart(prev => prev.filter(item => !(item.id === id && item.selectedModifier === modifier)));
  };

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.quantity, 0), [cart]);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-neon-red selection:text-white overflow-x-hidden">
      <AnimatePresence>
        {modifierItem && (
          <ModifierModal 
            item={modifierItem} 
            onConfirm={(mod) => addToCart(modifierItem, mod)}
            onCancel={() => setModifierItem(null)}
          />
        )}
      </AnimatePresence>
      <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black via-black/80 to-transparent backdrop-blur-[2px]">
        <div className="max-w-md mx-auto px-6 py-4 flex justify-between items-center">
          <div className="font-display font-black text-2xl tracking-tighter italic">
            JUDALI<span className="text-neon-red">ROCK</span>
          </div>
          <button 
            onClick={() => setActiveTab('cart')}
            className="relative p-2 bg-dark-card rounded-full border border-gray-800 active:scale-90 transition-transform"
          >
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-neon-red text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      <main className="max-w-md mx-auto min-h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'home' && <Home onGoToMenu={() => setActiveTab('menu')} />}
            {activeTab === 'menu' && <Menu onAddToCart={addToCart} />}
            {activeTab === 'cart' && (
              <Cart 
                cart={cart} 
                updateQuantity={updateQuantity} 
                removeFromCart={removeFromCart} 
              />
            )}
            {activeTab === 'location' && <Location />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        cartCount={cartCount} 
      />

      <ChatBot onAddToCart={addToCart} />
      <WhatsAppButton />
    </div>
  );
}
