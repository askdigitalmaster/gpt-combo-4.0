'use client';

import React, { useState, useEffect } from 'react';
import { Send, Bot, Sparkles, Hash, Zap, Trash2, Settings, History, ChevronLeft, ChevronRight, Share2, Copy, ThumbsUp, ThumbsDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MODELS = [
    { id: 'chatgpt', name: 'ChatGPT-4o', icon: Sparkles, color: '#10a37f' },
    { id: 'grok', name: 'Grok-2', icon: Hash, color: '#ffffff' },
    { id: 'gemini', name: 'Gemini 1.5 Pro', icon: Bot, color: '#4285f4' }
];

export default function ChatPage() {
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<any[]>([]);
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>({
        chatgpt: false,
        grok: false,
        gemini: false
    });

    const [responses, setResponses] = useState<Record<string, string>>({
        chatgpt: '',
        grok: '',
        gemini: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = { role: 'user', content: input };
        setMessages([...messages, userMsg]);

        // Simulate API calls
        setLoadingStates({ chatgpt: true, grok: true, gemini: true });

        // Mocking responses
        setTimeout(() => {
            setResponses(prev => ({ ...prev, chatgpt: "ChatGPT: That's an interesting question. Based on my training, I can explain that Combo GPT-4.0 is a revolutionary platform..." }));
            setLoadingStates(prev => ({ ...prev, chatgpt: false }));
        }, 1500);

        setTimeout(() => {
            setResponses(prev => ({ ...prev, grok: "Grok: Oh, look who's asking about Combo GPT! It's basically the ultimate power-user tool. Why use one when you can use three? Efficiency, darling." }));
            setLoadingStates(prev => ({ ...prev, grok: false }));
        }, 2200);

        setTimeout(() => {
            setResponses(prev => ({ ...prev, gemini: "Gemini: Hello. I've analyzed your query. Combo GPT-4.0 represents a significant advancement in multi-model orchestration, allowing for comparative analysis of LLM outputs..." }));
            setLoadingStates(prev => ({ ...prev, gemini: false }));
        }, 3000);

        setInput('');
    };

    return (
        <div className="flex h-screen bg-[#050505] text-white overflow-hidden">
            {/* Sidebar */}
            <motion.aside
                initial={false}
                animate={{ width: isSidebarOpen ? 280 : 0 }}
                className="glass border-r border-white/5 flex flex-col overflow-hidden relative"
            >
                <div className="p-6">
                    <div className="text-xl font-bold gradient-text mb-8">Combo GPT</div>
                    <button className="w-full button-secondary flex items-center justify-center gap-2 mb-8">
                        <Trash2 size={16} />
                        Clear Chat
                    </button>

                    <div className="space-y-4">
                        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">History</div>
                        <div className="space-y-2">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="p-3 rounded-lg hover:bg-white/5 cursor-pointer flex items-center gap-3 transition-colors border border-transparent hover:border-white/10 text-sm text-gray-400">
                                    <History size={14} />
                                    Chat session {i}...
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-auto p-6 border-t border-white/5">
                    <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 cursor-pointer transition-colors text-gray-400">
                        <Settings size={18} />
                        <span>Settings</span>
                    </div>
                </div>
            </motion.aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col relative h-full">
                {/* Toggle Sidebar Button */}
                <button
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                    className="absolute left-4 top-4 z-50 p-2 glass rounded-lg hover:bg-white/10 transition-colors"
                >
                    {isSidebarOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
                </button>

                {/* Header */}
                <header className="h-16 flex items-center justify-center border-b border-white/5 glass z-40">
                    <div className="flex gap-4">
                        {MODELS.map(model => (
                            <div key={model.id} className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                                <model.icon size={14} color={model.color} />
                                <span className="text-xs font-medium">{model.name}</span>
                            </div>
                        ))}
                    </div>
                </header>

                {/* Triple Pane View */}
                <div className="flex-1 flex overflow-hidden">
                    {MODELS.map((model, idx) => (
                        <div key={model.id} className={`flex-1 flex flex-col border-r border-white/5 ${idx === 2 ? 'border-r-0' : ''}`}>
                            <div className="p-4 border-b border-white/5 bg-white/2 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <model.icon size={18} color={model.color} />
                                    <span className="font-semibold text-sm">{model.name}</span>
                                </div>
                                {loadingStates[model.id] && (
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                                    >
                                        <Zap size={14} className="text-yellow-500" />
                                    </motion.div>
                                )}
                            </div>

                            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                                {responses[model.id] ? (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="prose prose-invert max-w-none text-gray-300 leading-relaxed"
                                    >
                                        {responses[model.id]}

                                        <div className="mt-8 flex gap-4 text-gray-500">
                                            <button className="hover:text-white transition-colors"><Copy size={16} /></button>
                                            <button className="hover:text-white transition-colors"><Share2 size={16} /></button>
                                            <button className="hover:text-white transition-colors"><ThumbsUp size={16} /></button>
                                            <button className="hover:text-white transition-colors"><ThumbsDown size={16} /></button>
                                        </div>
                                    </motion.div>
                                ) : (
                                    <div className="h-full flex flex-col items-center justify-center text-gray-600 text-center">
                                        <div className="p-4 rounded-3xl bg-white/2 mb-4">
                                            <model.icon size={48} className="opacity-20" />
                                        </div>
                                        <p className="text-sm">Waiting for prompt...</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Input Area */}
                <div className="p-8 glass border-t border-white/5">
                    <form
                        onSubmit={handleSubmit}
                        className="max-w-4xl mx-auto relative group"
                    >
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask anything to the trio..."
                            className="w-full bg-[#111] border border-white/10 rounded-2xl py-4 pl-6 pr-16 focus:outline-none focus:border-purple-500/50 transition-all text-gray-200 placeholder:text-gray-600 shadow-2xl"
                        />
                        <button
                            type="submit"
                            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-purple-600 rounded-xl hover:bg-purple-700 transition-colors"
                        >
                            <Send size={20} />
                        </button>
                    </form>
                    <div className="text-center mt-3 text-[10px] text-gray-600 uppercase tracking-widest font-bold">
                        Powered by GPT-4o, Grok-2, and Gemini 1.5 Pro
                    </div>
                </div>
            </main>
        </div>
    );
}
