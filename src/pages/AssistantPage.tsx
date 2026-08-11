import React, { useState } from 'react';
import { useAgri } from '../context/AgriContext';
import { ASSISTANT_PRESETS } from '../data/mockData';
import { ChatMessage } from '../types/agri';
import { MessageSquare, Send, Bot, User, Sparkles, Sprout } from 'lucide-react';

export const AssistantPage: React.FC = () => {
  const { t, weather } = useAgri();

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'assistant',
      text: 'Namaste! I am AgriShield Assistant, your AI agronomist companion. Ask me any question about crop yellowing, disease prevention, or treatment timing.',
      timestamp: 'Just now',
      suggestedActions: [
        'Why are my tomato leaves turning yellow?',
        'Will rain affect my crop treatment today?',
        'When should I inspect my field?'
      ]
    }
  ]);

  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // AI answer generator logic
    setTimeout(() => {
      let botReply = '';
      const query = textToSend.toLowerCase();

      if (query.includes('yellow') || query.includes('leaf') || query.includes('tomato')) {
        botReply = `Yellowing tomato leaves are commonly caused by Early Blight (fungal Alternaria), over-watering, or nitrogen deficiency. Since current humidity in ${weather.locationName} is ${weather.humidity}%, fungal blight is the most likely cause. Inspect the lower leaves for dark target rings and remove infected leaves to improve ventilation.`;
      } else if (query.includes('rain') || query.includes('water') || query.includes('treatment')) {
        botReply = `Rain probability today is ${weather.rainProbability}%. We strongly recommend avoiding foliar spray treatments if rain is expected within 4 to 6 hours, as rain washes away protective treatments into the soil. Wait for the recommended morning window (7:00 AM - 10:00 AM) tomorrow.`;
      } else if (query.includes('inspect') || query.includes('field') || query.includes('when')) {
        botReply = `The optimal field inspection time for ${weather.locationName} is early morning between 6:30 AM and 9:30 AM. During these hours, overnight leaf dew evaporates, wind speed is calm (${weather.windSpeed} km/h), and morning light makes leaf spots easy to spot.`;
      } else if (query.includes('prevent') || query.includes('organic')) {
        botReply = `To prevent fungal diseases organically: 1. Mulch soil around plant stems to prevent rain splash. 2. Prune lower foliage up to 1 foot above soil. 3. Apply organic neem kernel extract (10,000 ppm) or Trichoderma bio-control during cool dry morning hours.`;
      } else {
        botReply = `Great question regarding your crop health! Based on current microclimate conditions in ${weather.locationName} (${weather.temperature}°C, ${weather.humidity}% humidity), we advise maintaining proper inter-row spacing, avoiding overhead watering, and confirming severe leaf symptoms with your local agricultural officer.`;
      }

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: botReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="space-y-6 pb-12 max-w-4xl mx-auto">
      
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold mb-2">
          <Bot className="w-3.5 h-3.5 text-amber-400" />
          AI AGRONOMIST CHATBOT
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-white">{t.assistantTitle}</h1>
        <p className="text-xs sm:text-sm text-slate-300 mt-1">{t.assistantSubtitle}</p>
      </div>

      {/* Preset Farmer Query Chips */}
      <div className="flex flex-wrap gap-2">
        {ASSISTANT_PRESETS.map((preset, idx) => (
          <button
            key={idx}
            onClick={() => sendMessage(preset)}
            className="px-3 py-1.5 rounded-xl bg-emerald-950/60 hover:bg-emerald-900 border border-emerald-800/40 text-emerald-300 text-xs font-bold transition-all text-left"
          >
            💬 {preset}
          </button>
        ))}
      </div>

      {/* Chat Window Card */}
      <div className="glass-card rounded-3xl border border-emerald-500/30 shadow-2xl flex flex-col h-[520px] overflow-hidden">
        
        {/* Chat Messages Log */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${
                msg.sender === 'user' ? 'flex-row-reverse' : ''
              }`}
            >
              <div
                className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 shadow-md ${
                  msg.sender === 'user'
                    ? 'bg-amber-500 text-slate-950 font-bold'
                    : 'bg-emerald-600 text-white'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>

              <div
                className={`max-w-md p-4 rounded-2xl text-xs space-y-2 leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-emerald-600 text-white rounded-tr-none'
                    : 'bg-[#092214] border border-emerald-800/50 text-slate-200 rounded-tl-none'
                }`}
              >
                <div className="flex justify-between items-center text-[10px] opacity-75 font-semibold">
                  <span>{msg.sender === 'user' ? 'You' : 'AgriShield Assistant'}</span>
                  <span>{msg.timestamp}</span>
                </div>
                <p>{msg.text}</p>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold animate-pulse p-2">
              <Bot className="w-4 h-4 text-amber-400" />
              <span>AgriShield Assistant is typing response...</span>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(inputText);
          }}
          className="p-4 bg-[#081a10] border-t border-emerald-800/40 flex items-center gap-3"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Ask anything about crop symptoms, rain timing, or organic treatments..."
            className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-emerald-800/60 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-emerald-400"
          />
          <button
            type="submit"
            disabled={!inputText.trim()}
            className="p-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold disabled:opacity-50 transition-all"
          >
            <Send className="w-4 h-4 text-slate-950" />
          </button>
        </form>

      </div>

    </div>
  );
};
