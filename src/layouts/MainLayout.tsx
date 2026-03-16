import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, LogOut, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function MainLayout() {
    const location = useLocation();
    const { logout } = useAuth();

    const isActive = (path: string) => location.pathname === path;

    return (
        <div className="flex h-screen bg-gray-50/50 selection:bg-indigo-100 selection:text-indigo-900">
            {/* Sidebar */}
            <aside className="w-72 bg-white/80 border-r border-gray-100 flex flex-col backdrop-blur-md shadow-[4px_0_24px_-12px_rgba(0,0,0,0.1)] z-10">
                <div className="p-6 border-b border-gray-100/50">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg shadow-indigo-200 flex items-center justify-center transform rotate-3 hover:rotate-0 transition-all duration-300">
                            <ShieldCheck className="text-white" size={20} />
                        </div>
                        <h1 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600 tracking-tight">
                            HomeVault
                        </h1>
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-2 mt-2">
                    <Link
                        to="/dashboard"
                        className={`group flex items-center gap-3 px-4 py-3.5 rounded-xl font-semibold transition-all duration-300 relative overflow-hidden ${isActive('/dashboard')
                                ? 'text-indigo-700 bg-indigo-50/80 shadow-sm border border-indigo-100'
                                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900 border border-transparent'
                            }`}
                    >
                        {isActive('/dashboard') && (
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-r-full"></div>
                        )}
                        <LayoutDashboard size={20} className={`transition-transform duration-300 ${isActive('/dashboard') ? 'scale-110' : 'group-hover:scale-110'}`} />
                        <span>Dashboard</span>
                    </Link>

                    <Link
                        to="/inventory"
                        className={`group flex items-center gap-3 px-4 py-3.5 rounded-xl font-semibold transition-all duration-300 relative overflow-hidden ${isActive('/inventory')
                                ? 'text-indigo-700 bg-indigo-50/80 shadow-sm border border-indigo-100'
                                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900 border border-transparent'
                            }`}
                    >
                        {isActive('/inventory') && (
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-r-full"></div>
                        )}
                        <Package size={20} className={`transition-transform duration-300 ${isActive('/inventory') ? 'scale-110' : 'group-hover:scale-110'}`} />
                        <span>Inventory</span>
                    </Link>
                </nav>

                <div className="p-4 border-t border-gray-100/50 mb-2">
                    <button
                        onClick={logout}
                        className="group flex items-center gap-3 px-4 py-3.5 rounded-xl font-semibold text-gray-500 hover:bg-red-50 hover:text-red-600 hover:border-red-100 border border-transparent w-full transition-all duration-300"
                    >
                        <LogOut size={20} className="transition-transform duration-300 group-hover:-translate-x-1" />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto relative">
                {/* Subtle background gradient for depth */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/30 to-purple-50/10 pointer-events-none -z-10"></div>

                <div className="p-8 max-w-7xl mx-auto min-h-full">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
