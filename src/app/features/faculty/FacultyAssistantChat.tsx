import { useEffect, useMemo, useRef, useState } from 'react';
import { Bot, Send, Sparkles, User } from 'lucide-react';
import { resolveFacultyQuery, type FacultyAssistantResponse } from './facultyQueryEngine';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  alerts?: string[];
}

export function FacultyAssistantChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      role: 'assistant',
      text: 'Faculty Assistant ready. Ask with a roll number (example: Show full summary for STU012).',
    },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, typing]);

  const disabled = useMemo(() => typing || !input.trim(), [typing, input]);

  const onSend = async () => {
    if (disabled) return;

    const query = input.trim();
    setInput('');

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: query,
    };

    setMessages((prev) => [...prev, userMsg]);
    setTyping(true);

    const result: FacultyAssistantResponse = await resolveFacultyQuery(query);

    const botMsg: ChatMessage = {
      id: `a-${Date.now()}`,
      role: 'assistant',
      text: result.text,
      alerts: result.alerts,
    };

    setMessages((prev) => [...prev, botMsg]);
    setTyping(false);
  };

  return (
    <div className="space-y-5">
      <section className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-violet-700 via-indigo-700 to-blue-700 text-white shadow-xl">
        <h1 className="text-3xl font-semibold flex items-center gap-2"><Sparkles className="w-6 h-6" /> Faculty Smart Chat Assistant</h1>
        <p className="text-blue-100 mt-2">Ask student-wise academic queries by roll number for actionable insights.</p>
      </section>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
        <div className="h-[60vh] overflow-auto p-4 space-y-3">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-3xl rounded-2xl px-4 py-3 whitespace-pre-line ${message.role === 'user' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100'}`}>
                <div className="inline-flex items-center gap-1 text-xs opacity-80 mb-1">
                  {message.role === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                  {message.role === 'user' ? 'You' : 'Assistant'}
                </div>
                <p className="text-sm leading-6">{message.text}</p>
                {message.alerts && message.alerts.length > 0 && (
                  <ul className="mt-3 space-y-1 text-xs">
                    {message.alerts.map((alert, idx) => (
                      <li key={`${message.id}-alert-${idx}`} className="px-2 py-1 rounded-md bg-amber-500/20 text-amber-700 dark:text-amber-300">
                        {alert}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}

          {typing && (
            <div className="flex justify-start">
              <div className="rounded-2xl px-4 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-slate-500 animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-slate-500 animate-bounce [animation-delay:120ms]" />
                <span className="w-2 h-2 rounded-full bg-slate-500 animate-bounce [animation-delay:240ms]" />
                Assistant typing...
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        <div className="border-t border-slate-200 dark:border-slate-800 p-3 flex items-center gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && onSend()}
            placeholder="Ask e.g., 'Show full summary for STU012'"
            className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2.5 text-sm"
          />
          <button
            onClick={onSend}
            disabled={disabled}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white px-4 py-2.5"
          >
            <Send className="w-4 h-4" /> Send
          </button>
        </div>
      </div>
    </div>
  );
}
