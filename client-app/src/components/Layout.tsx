import React from 'react';
import { Terminal, Smartphone, Settings, LogOut, Shield } from 'lucide-react';

interface LayoutProps {
    children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
    return (
        <div className="min-h-screen bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center bg-fixed font-sans text-gray-100">
            <div className="min-h-screen bg-black/80 backdrop-blur-sm flex">
                {/* Sidebar */}
                <aside className="w-64 border-r border-white/10 bg-black/40 backdrop-blur-md p-6 flex flex-col hidden md:flex">
                    <div className="flex items-center gap-3 mb-10 px-2">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-roy-500 to-purple-600 flex items-center justify-center shadow-[0_0_15px_rgba(14,165,233,0.5)]">
                            <Shield className="text-white w-6 h-6" />
                        </div>
                        <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-roy-400 to-white tracking-widest">
                            ROY<span className="font-thin text-white/70">VERIFY</span>
                        </h1>
                    </div>

                    <nav className="flex-1 space-y-2">
                        <NavItem icon={<Smartphone size={20} />} label="My Numbers" active />
                        <NavItem icon={<Terminal size={20} />} label="Terminal" />
                        <NavItem icon={<Settings size={20} />} label="Settings" />
                    </nav>

                    <button className="flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors mt-auto">
                        <LogOut size={20} />
                        <span>Disconnect</span>
                    </button>
                </aside>

                {/* Main Content */}
                <main className="flex-1 overflow-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
    return (
        <button className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${active ? 'bg-roy-600/20 text-roy-400 border border-roy-500/30 shadow-[0_0_10px_rgba(2,132,199,0.2)]' : 'hover:bg-white/5 text-gray-400 hover:text-white'}`}>
            <span className={`${active ? 'text-roy-400' : 'text-gray-500 group-hover:text-white'}`}>{icon}</span>
            <span className="font-medium tracking-wide">{label}</span>
        </button>
    );
}
