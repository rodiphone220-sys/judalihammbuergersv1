import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, Send, Loader2, Music } from 'lucide-react';
import { GoogleGenAI, Type, FunctionDeclaration } from "@google/genai";
import { MenuItem, MENU_DATA } from '../types';

interface Message {
  role: 'user' | 'model';
  text: string;
}

interface ChatBotProps {
  onAddToCart: (item: MenuItem, modifier?: string) => void;
}

const addToCartFunctionDeclaration: FunctionDeclaration = {
  name: "addToCart",
  parameters: {
    type: Type.OBJECT,
    description: "Agrega un producto del menú al carrito de compras.",
    properties: {
      itemId: {
        type: Type.STRING,
        description: "El ID del producto (ej: 'b_cl', 'be_pr', 'j_8', 'ch_tc').",
      },
      modifier: {
        type: Type.STRING,
        description: "La salsa o modificador opcional (ej: 'MANGO HABANERO', 'BBQ'). Solo para alitas (JUDALITAS) y BONELESS.",
      },
    },
    required: ["itemId"],
  },
};

export const ChatBot: React.FC<ChatBotProps> = ({ onAddToCart }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: '¡Qué onda Rocker! 🎸 Soy el Judali-Bot. ¿Qué burger legendaria o chela bien fría se te antoja hoy?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      
      const systemInstruction = `Eres "Judali-Bot", el mesero virtual de "Judali Burgers & Rock". 
      Tu personalidad es rockera, amigable, entusiasta y con mucha actitud. 
      Usa palabras como "Rocker", "Legendario", "Sabor", "🎸", "🤘".
      
      Tu objetivo es ayudar a los clientes a elegir del menú y agregar productos al carrito.
      
      MENÚ DISPONIBLE:
      ${JSON.stringify(MENU_DATA, null, 2)}
      
      REGLAS:
      1. Si el usuario quiere algo del menú, usa la función 'addToCart'.
      2. Si el usuario pregunta qué lleva algo, descríbelo con pasión rockera.
      3. Siempre sé amable y mantén la temática de Rock & Roll.
      4. Si el usuario pide JUDALITAS (alitas) o BONELESS, pregúntale qué salsa prefiere de las disponibles: MANGO HABANERO, PIÑA HABANERO, TAMARINDO HABANERO, SPICY WINGS, BUFFALO HOT, BUFFALO WINGS, BUFFALO MANGO, BBQ CHIPOTLE, BBQ, LEMON PEPPER, AJO PARMESANO.
      5. No inventes productos que no están en el menú.
      6. Tenemos una sección increíble de CHELAS, MARGARITAS, COCTELES y SHOTS. ¡Promuévelos!`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: messages.concat({ role: 'user', text: userMessage }).map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
        })),
        config: {
          systemInstruction,
          tools: [{ functionDeclarations: [addToCartFunctionDeclaration] }],
        },
      });

      const functionCalls = response.functionCalls;
      if (functionCalls) {
        for (const call of functionCalls) {
          if (call.name === 'addToCart') {
            const { itemId, modifier } = call.args as { itemId: string, modifier?: string };
            const item = MENU_DATA.find(i => i.id === itemId);
            if (item) {
              onAddToCart(item, modifier);
              setMessages(prev => [...prev, { 
                role: 'model', 
                text: `¡Listo Rocker! He agregado ${item.name}${modifier ? ` con salsa ${modifier}` : ''} a tu carrito. 🤘 ¿Algo más para completar el set?` 
              }]);
            }
          }
        }
      } else {
        setMessages(prev => [...prev, { role: 'model', text: response.text || '¡Algo salió mal en el escenario! Intenta de nuevo.' }]);
      }
    } catch (error) {
      console.error('ChatBot Error:', error);
      setMessages(prev => [...prev, { role: 'model', text: '¡Hubo un corto circuito en el amplificador! 🎸 Intenta de nuevo más tarde.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-20 right-6 z-40 bg-neon-red text-white p-3.5 rounded-full neon-shadow hover:scale-110 transition-transform active:scale-90"
      >
        <MessageCircle size={24} />
      </button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            className="fixed bottom-24 right-6 left-6 md:left-auto md:w-96 z-50 bg-dark-card border border-neon-red/30 rounded-3xl overflow-hidden neon-shadow flex flex-col h-[500px] max-h-[70dvh]"
          >
            {/* Header */}
            <div className="bg-neon-red p-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Music size={20} />
                <span className="font-display font-black uppercase tracking-wider">Judali-Bot</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white">
                <X size={24} />
              </button>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar"
            >
              {messages.map((m, i) => (
                <div 
                  key={i} 
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                    m.role === 'user' 
                      ? 'bg-neon-red text-white rounded-tr-none' 
                      : 'bg-black border border-gray-800 text-gray-200 rounded-tl-none'
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-black border border-gray-800 p-3 rounded-2xl rounded-tl-none">
                    <Loader2 size={16} className="animate-spin text-neon-red" />
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 bg-black border-t border-gray-900">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Escribe algo rockero..."
                  className="flex-1 bg-dark-card border border-gray-800 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-neon-red transition-colors"
                />
                <button
                  onClick={handleSend}
                  disabled={isLoading}
                  className="bg-neon-red text-white p-2 rounded-xl disabled:opacity-50"
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
