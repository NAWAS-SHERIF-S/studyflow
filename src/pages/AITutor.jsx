import { useState } from 'react';
import { Card, CardContent } from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import { Bot, Send, User, Sparkles } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

const AITutor = () => {
    const [messages, setMessages] = useState([
        { id: 1, text: "Hello! I'm your AI Study Tutor. How can I help you today? I can explain complex topics, create quizzes, or summarize notes for you.", sender: 'ai' }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setLoading(true);

        // Mock AI Response
        setTimeout(() => {
            const aiMsg = {
                id: Date.now() + 1,
                text: "That's a great question! As a simulated AI, I can tell you that breaking down complex tasks into smaller chunks (like we do with the Pomodoro technique) is scientifically proven to improve retention. Would you like me to generate a summary for a specific topic?",
                sender: 'ai'
            };
            setMessages(prev => [...prev, aiMsg]);
            setLoading(false);
        }, 1500);
    };

    return (
        <div className="h-[calc(100vh-6rem)] flex flex-col gap-4">
            <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
                    <Bot className="text-white" size={24} />
                </div>
                <div>
                    <h1 className="text-2xl font-serif font-bold text-stone-900 dark:text-stone-100">AI Tutor</h1>
                    <p className="text-stone-500 dark:text-stone-400 text-sm">Always here to help you learn.</p>
                </div>
            </div>

            <Card className="flex-1 flex flex-col overflow-hidden glass-card border-none">
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.map((msg) => (
                        <div key={msg.id} className={twMerge("flex gap-3 max-w-[85%]", msg.sender === 'user' ? "ml-auto flex-row-reverse" : "")}>
                            <div className={twMerge(
                                "w-8 h-8 rounded-full flex items-center justify-center shrink-0 backdrop-blur-sm shadow-sm",
                                msg.sender === 'ai' ? "bg-indigo-100/80 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300" : "bg-orange-100/80 text-orange-700 dark:bg-orange-900/50 dark:text-orange-300"
                            )}>
                                {msg.sender === 'ai' ? <Sparkles size={16} /> : <User size={16} />}
                            </div>
                            <div className={twMerge(
                                "p-4 rounded-2xl text-sm leading-relaxed shadow-sm backdrop-blur-md border border-white/20 dark:border-white/5",
                                msg.sender === 'ai'
                                    ? "bg-white/70 dark:bg-stone-800/70 text-stone-800 dark:text-stone-200 rounded-tl-none"
                                    : "bg-orange-600/90 text-white rounded-tr-none shadow-orange-500/20"
                            )}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    {loading && (
                        <div className="flex gap-3 max-w-[80%]">
                            <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400 flex items-center justify-center shrink-0">
                                <Sparkles size={16} />
                            </div>
                            <div className="bg-white dark:bg-stone-800 p-4 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-2">
                                <div className="w-2 h-2 bg-stone-400 rounded-full animate-bounce"></div>
                                <div className="w-2 h-2 bg-stone-400 rounded-full animate-bounce delay-75"></div>
                                <div className="w-2 h-2 bg-stone-400 rounded-full animate-bounce delay-150"></div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="p-4 bg-white/50 dark:bg-stone-900/50 border-t border-stone-200/50 dark:border-stone-800/50 backdrop-blur-md">
                    <form onSubmit={handleSend} className="flex gap-2">
                        <Input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask anything about your study topics..."
                            className="flex-1 glass-input border-none shadow-inner bg-white/50 dark:bg-black/20"
                            autoFocus
                        />
                        <Button type="submit" disabled={!input.trim() || loading} className="px-4">
                            <Send size={20} />
                        </Button>
                    </form>
                </div>
            </Card>
        </div>
    );
};

export default AITutor;
