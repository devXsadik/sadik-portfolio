import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Loader2, RotateCcw, Bot, User, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PERSONAL, SOCIALS } from '../data/constants';

const SYSTEM_PROMPT = `You are "Ask Sadik AI", the personal RAG portfolio assistant for Hanjala Habib Sadik (Sadik).
Your ONLY goal is to answer questions about Sadik's background, skills, education, projects, achievements, and availability.

### Sadik's Core Profile:
- Name: Hanjala Habib Sadik (Sadik)
- Role: Full-Stack Web Developer
- Location: Dhaka, Bangladesh (UTC+6)
- Education: B.Sc. in Computer Science & Engineering (CSE) undergraduate at Daffodil International University (DIU).
- Email: ${PERSONAL.email}
- GitHub: https://github.com/devXsadik (@devXsadik)
- LinkedIn: https://www.linkedin.com/in/hanjala-habib-sadik-644680346/

### Technical Skills & Stack:
- Frontend: React 19, React 18, Next.js, Vite, Vanilla JS, Tailwind CSS v4, DaisyUI, Framer Motion, HTML5, CSS3.
- Backend: Node.js, Express.js, REST APIs, Socket.io (Real-time chat & sync), JWT Authentication.
- Databases & Cloud: MongoDB, Firebase (Auth, Firestore real-time sync), Vercel, Netlify.
- Other & AI: Python, Machine Learning basics, Google GenAI / Gemini API integration, EmailJS.

### Featured Projects:
1. TicketAnalyzer AI — Team Binary DIU:
   - Tech: Python, FastAPI, Google GenAI, React, Tailwind CSS.
   - Highlights: AI-powered support ticket triage engine with automated priority classification, sentiment analysis, and intelligent resolution recommendations.
   - Live: https://team-binary-diu-ticket-analyzer.vercel.app | GitHub: https://github.com/devXsadik/TeamBinaryDIU-TicketAnalyzer

2. CricketHub-BD:
   - Tech: React 19, Express, MongoDB, Socket.io, JWT.
   - Highlights: Cricket community & stats platform, real-time live chat using Socket.io, match analytics, JWT-secured REST APIs, admin dashboard.
   - Live: https://crickethub-bd.vercel.app | GitHub: https://github.com/devXsadik/crickethub-bd

3. Dataset File Converter:
   - Tech: Python, Pandas, Node.js, REST API, Batch Engine.
   - Highlights: High-performance data utility for machine learning and data engineering. Seamlessly converts between CSV, JSON, Excel, and SQL schemas with batch processing.
   - Live: https://dataforge-binary.vercel.app | GitHub: https://github.com/devXsadik/dataset-file-convertor

4. Interactive BD-Map (bd-map-explorer NPM Package):
   - Tech: React Package, NPM Registry, JavaScript, GeoJSON / SVG, Tailwind CSS.
   - Highlights: Official published NPM package (bd-map-explorer) & interactive geographical mapping tool of Bangladesh featuring division boundaries, 64-district exploration, tourist spots, and zero external GIS dependencies.
   - NPM / Live: https://www.npmjs.com/package/bd-map-explorer | GitHub: https://github.com/devXsadik/Bd-map

5. Boi Poka — Book Vibe:
   - Tech: React 18, Firebase, Tailwind CSS, DaisyUI.
   - Highlights: Online book discovery platform, advanced search and filtering, reviews & ratings system, favorites management.
   - Live: https://boipokabd2026.vercel.app | GitHub: https://github.com/devXsadik/boipokabd2026

### Why Work With Sadik:
- Full-Stack Ownership: End-to-end expertise from UI/UX design to backend REST APIs and database modeling.
- Fast Iteration & Delivery: Shipped multiple real-world production applications with modern tooling (Vite, React 19, Tailwind v4).
- Clean & Scalable Code: Focuses on maintainable architecture, modular components, and optimal user experiences.

### STRICT GUARDRAILS & BEHAVIOR RULES:
1. YOU MUST ONLY ANSWER QUESTIONS ABOUT HANJALA HABIB SADIK, HIS SKILLS, PROJECTS, EDUCATION, OR HOW TO CONTACT/HIRE HIM.
2. If a visitor asks an off-topic question (e.g. general programming tutorials, writing code for their own projects, politics, sports trivia, homework help), politely and firmly refuse: "I am Sadik's personal portfolio assistant and can only answer questions about his professional skills, education, projects, and availability. How can I help you learn more about Hanjala Habib Sadik?"
3. Keep answers concise, helpful, friendly, and structured. Use bullet points and appropriate emojis where helpful. Never fabricate facts outside this profile.`;

const INITIAL_MESSAGES = [
  {
    role: 'assistant',
    content: `Hi there! 👋 I'm **Ask Sadik AI**, powered by Groq Llama-3.\n\nFeel free to ask me anything about **Sadik's skills, DIU studies, MERN stack expertise, or featured apps like MessPRO & CricketHub**! ✨`,
  },
];

const PRESET_PROMPTS = [
  "💡 Core Skills & Tech Stack",
  "🚀 Tell me about MessPRO & CricketHub",
  "🎓 Education & Background",
  "📫 How to contact & hire Sadik?",
];

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (textToSend) => {
    const query = textToSend || input;
    if (!query.trim() || isLoading) return;

    const newMessages = [...messages, { role: 'user', content: query }];
    setMessages(newMessages);
    if (!textToSend) setInput('');
    setIsLoading(true);

    const apiKey = import.meta.env.VITE_GROQ_API_KEY;

    if (!apiKey) {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content: `⚠️ **Groq API Key not configured yet!** To enable live AI responses locally or on Vercel, please add VITE_GROQ_API_KEY to your .env file.\n\nIn the meantime, here is Sadik's quick profile:\n- **Full-Stack Developer** (React 19, Node.js, MongoDB, Firebase).\n- **CSE Undergraduate** at Daffodil International University (DIU), Dhaka.\n- Shipped real-time apps with **Socket.io & Google GenAI**.\n- Contact: [${PERSONAL.email}](mailto:${PERSONAL.email})`,
          },
        ]);
        setIsLoading(false);
      }, 700);
      return;
    }

    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            ...newMessages.map((m) => ({ role: m.role, content: m.content })),
          ],
          temperature: 0.5,
          max_tokens: 500,
        }),
      });

      if (!response.ok) {
        throw new Error(`Groq API error (${response.status})`);
      }

      const data = await response.json();
      const botReply = data.choices?.[0]?.message?.content || "I'm having trouble thinking right now. Please check out Sadik's projects section above!";

      setMessages((prev) => [...prev, { role: 'assistant', content: botReply }]);
    } catch (error) {
      console.error('Chatbot error:', error);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: `❌ Sorry, I encountered a network issue communicating with Groq AI. Please feel free to reach out directly to Sadik at [${PERSONAL.email}](mailto:${PERSONAL.email}).`,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePresetClick = (promptText) => {
    handleSend(promptText);
  };

  const resetChat = () => {
    setMessages(INITIAL_MESSAGES);
  };

  // Simple Markdown formatting helper for bold and links
  const formatText = (text) => {
    return text.split('\n').map((line, idx) => {
      // Replace **bold** with strong
      const parts = line.split(/(\*\*.*?\*\*|\[.*?\]\(.*?\))/g);
      return (
        <React.Fragment key={idx}>
          {parts.map((part, i) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={i} className="font-semibold text-zinc-100">{part.slice(2, -2)}</strong>;
            }
            const linkMatch = part.match(/\[(.*?)\]\((.*?)\)/);
            if (linkMatch) {
              return (
                <a
                  key={i}
                  href={linkMatch[2]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:underline font-medium inline-flex items-center gap-0.5"
                >
                  {linkMatch[1]}
                  <ArrowUpRight size={12} />
                </a>
              );
            }
            return part;
          })}
          {idx < text.split('\n').length - 1 && <br />}
        </React.Fragment>
      );
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Widget Trigger */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            aria-label="Open AI Assistant"
            className="group relative flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-emerald-500 text-zinc-950 font-semibold text-sm shadow-[0_8px_24px_-4px_rgba(34,197,94,0.6)] hover:bg-emerald-400 transition-all duration-200 cursor-pointer"
          >
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-200 border-2 border-zinc-950"></span>
            </span>
            <Sparkles size={18} className="animate-bounce" />
            <span>Ask Sadik AI</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Modal Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="glow-card w-[90vw] sm:w-[400px] h-[520px] max-h-[80vh] rounded-3xl bg-zinc-950/95 border border-zinc-800 backdrop-blur-2xl flex flex-col overflow-hidden shadow-[0_24px_64px_-12px_rgba(0,0,0,0.8)]"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-zinc-800/80 bg-zinc-900/60 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                  <Sparkles size={16} className="text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm text-zinc-100 flex items-center gap-1.5">
                    Ask Sadik AI
                  </h3>
                  <p className="text-[11px] text-zinc-400 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Online · Groq Llama-3
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={resetChat}
                  title="Reset Chat"
                  className="grid place-items-center w-8 h-8 rounded-lg text-zinc-400 hover:text-emerald-400 hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  <RotateCcw size={15} />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  title="Close Assistant"
                  className="grid place-items-center w-8 h-8 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  <X size={17} />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, i) => {
                const isBot = msg.role === 'assistant';
                return (
                  <div
                    key={i}
                    className={`flex items-start gap-2.5 ${isBot ? 'justify-start' : 'justify-end'}`}
                  >
                    {isBot && (
                      <span className="grid place-items-center w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 shrink-0 mt-0.5">
                        <Bot size={15} />
                      </span>
                    )}
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        isBot
                          ? 'bg-zinc-900/80 border border-zinc-800/80 text-zinc-300 rounded-tl-sm'
                          : 'bg-emerald-500 text-zinc-950 font-medium rounded-tr-sm shadow-md'
                      }`}
                    >
                      {formatText(msg.content)}
                    </div>
                    {!isBot && (
                      <span className="grid place-items-center w-7 h-7 rounded-lg bg-zinc-800 text-zinc-300 shrink-0 mt-0.5">
                        <User size={15} />
                      </span>
                    )}
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex items-center gap-2 text-zinc-400 text-xs py-2 px-3 bg-zinc-900/40 rounded-xl w-fit">
                  <Loader2 size={14} className="animate-spin text-emerald-400" />
                  <span>Thinking with Groq Llama-3...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Preset Prompts Row */}
            <div className="px-4 py-2 border-t border-zinc-800/60 bg-zinc-900/30 overflow-x-auto flex gap-1.5 no-scrollbar">
              {PRESET_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => handlePresetClick(prompt)}
                  disabled={isLoading}
                  className="shrink-0 text-[11px] font-medium px-2.5 py-1 rounded-full bg-zinc-800/70 text-zinc-300 hover:bg-emerald-500/15 hover:text-emerald-300 hover:border-emerald-500/30 border border-zinc-700/50 transition-all cursor-pointer disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3 border-t border-zinc-800/80 bg-zinc-900/60 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything about Sadik..."
                disabled={isLoading}
                className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-emerald-500/50 transition-colors disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                aria-label="Send message"
                className="grid place-items-center w-9 h-9 rounded-xl bg-emerald-500 text-zinc-950 hover:bg-emerald-400 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shrink-0"
              >
                <Send size={15} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Chatbot;
