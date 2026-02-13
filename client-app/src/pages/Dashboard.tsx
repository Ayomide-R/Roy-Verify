import { Layout } from '../components/Layout';
import { Plus, RefreshCw, Smartphone, Clock, MessageSquare, Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import * as signalR from "@microsoft/signalr";

// Types matching Backend
interface VirtualNumber {
    id: number;
    phoneNumber: string;
    countryCode: string;
    provider: string;
    status: string;
    expiry: string;
}

interface SmsMessage {
    sender: string;
    message: string;
    timestamp: string;
}

export default function Dashboard() {
    const [activeNumbers, setActiveNumbers] = useState<VirtualNumber[]>([]);
    const [messages, setMessages] = useState<SmsMessage[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [connection, setConnection] = useState<signalR.HubConnection | null>(null);

    // Initialize SignalR
    useEffect(() => {
        const newConnection = new signalR.HubConnectionBuilder()
            .withUrl("http://localhost:5030/hubs/sms") // API URL
            .withAutomaticReconnect()
            .build();

        setConnection(newConnection);
    }, []);

    useEffect(() => {
        if (connection) {
            connection.start()
                .then(() => {
                    console.log('Connected to SignalR Hub');
                    connection.on('ReceiveSms', (message: any) => {
                        console.log('Received SMS:', message);
                        setMessages(prev => [message, ...prev]);
                    });
                })
                .catch(e => console.log('Connection failed: ', e));
        }
    }, [connection]);

    const rentNumber = async () => {
        setIsLoading(true);
        try {
            const response = await fetch('http://localhost:5030/api/Numbers/rent?country=US&provider=Telnyx', {
                method: 'POST'
            });
            const data = await response.json();
            setActiveNumbers(prev => [...prev, data]);
        } catch (error) {
            console.error("Failed to rent number", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Layout>
            <div className="p-8 max-w-7xl mx-auto">
                <header className="flex justify-between items-center mb-10">
                    <div>
                        <h2 className="text-3xl font-bold text-white mb-2">My Operations</h2>
                        <p className="text-gray-400">Manage your virtual numbers and incoming traffic.</p>
                    </div>
                    <button
                        onClick={rentNumber}
                        disabled={isLoading}
                        className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                        {isLoading ? <Loader2 className="animate-spin" size={18} /> : <Plus size={18} />}
                        <span>{isLoading ? 'Processing...' : 'Acquire New Number'}</span>
                    </button>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Active Numbers Column */}
                    <div className="lg:col-span-2 space-y-6">
                        <h3 className="text-xl font-semibold text-white/90 flex items-center gap-2">
                            <Smartphone className="text-roy-400" /> Active Lines
                        </h3>

                        <div className="grid gap-4">
                            {activeNumbers.length === 0 && (
                                <div className="p-10 text-center text-gray-500 bg-white/5 rounded-xl border border-dashed border-white/10">
                                    No active numbers. Rent one to get started.
                                </div>
                            )}

                            {activeNumbers.map((num) => (
                                <div key={num.id} className="glass-panel p-6 flex items-center justify-between group hover:border-roy-500/50 transition-all">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-xl">
                                            🇺🇸
                                        </div>
                                        <div>
                                            <div className="text-lg font-mono font-bold text-white tracking-wider">{num.phoneNumber}</div>
                                            <div className="text-sm text-gray-400 flex items-center gap-2">
                                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                                {num.provider} • <span className="text-roy-400">Active</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex gap-3">
                                        <button className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors">
                                            <RefreshCw size={18} />
                                        </button>
                                        <button className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-red-500/20 hover:border-red-500/50 hover:text-red-400 transition-all text-sm">
                                            Release
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Incoming Messages Column */}
                    <div className="space-y-6">
                        <h3 className="text-xl font-semibold text-white/90 flex items-center gap-2">
                            <MessageSquare className="text-roy-400" /> Live Feed
                        </h3>

                        <div className="glass-panel p-4 min-h-[500px] flex flex-col">
                            <div className="flex-1 space-y-4 overflow-y-auto max-h-[600px] custom-scrollbar">
                                {messages.length === 0 && (
                                    <div className="text-center py-20 text-gray-600 animate-pulse text-sm font-mono">
                                        Waiting for signals...
                                    </div>
                                )}

                                {messages.map((msg, idx) => (
                                    <div key={idx} className="bg-black/40 border border-white/5 p-4 rounded-lg hover:bg-black/60 transition-colors animate-in fade-in slide-in-from-top-4 duration-300">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="font-bold text-roy-300">{msg.sender || 'Unknown'}</span>
                                            <span className="text-xs text-gray-500 flex items-center gap-1">
                                                <Clock size={12} /> {new Date(msg.timestamp).toLocaleTimeString()}
                                            </span>
                                        </div>
                                        <div className="text-lg font-mono font-bold text-white tracking-wide mb-2 select-all cursor-copy break-all">
                                            {msg.message}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
