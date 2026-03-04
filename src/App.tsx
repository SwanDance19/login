import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LogIn, LogOut, User, Lock, Mail, LayoutDashboard, Settings, Bell, Search } from 'lucide-react';

// --- Components ---

const InputField = ({ label, type, icon: Icon, value, onChange, placeholder }: any) => (
  <div className="space-y-1.5">
    <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider ml-1">
      {label}
    </label>
    <div className="relative group">
      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-zinc-900 transition-colors">
        <Icon size={18} />
      </div>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-white border border-zinc-200 rounded-xl py-2.5 pl-10 pr-4 text-sm outline-none focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 transition-all shadow-sm"
      />
    </div>
  </div>
);

const Dashboard = ({ user, onLogout }: { user: string; onLogout: () => void }) => {
  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-bottom border-zinc-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="bg-zinc-900 text-white p-1.5 rounded-lg">
            <LayoutDashboard size={20} />
          </div>
          <span className="font-bold text-lg tracking-tight">PureAuth</span>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center bg-zinc-100 rounded-full px-3 py-1.5 gap-2 border border-zinc-200">
            <Search size={16} className="text-zinc-400" />
            <input type="text" placeholder="Search..." className="bg-transparent text-sm outline-none w-40" />
          </div>
          <button className="text-zinc-500 hover:text-zinc-900 transition-colors relative">
            <Bell size={20} />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
          <div className="h-8 w-px bg-zinc-200 mx-2"></div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-zinc-900 leading-none">{user}</p>
              <p className="text-xs text-zinc-500 mt-1">Administrator</p>
            </div>
            <div className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center text-white font-bold">
              {user.charAt(0).toUpperCase()}
            </div>
            <button 
              onClick={onLogout}
              className="p-2 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 max-w-7xl mx-auto w-full">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-zinc-900 tracking-tight">Welcome back, {user}!</h1>
          <p className="text-zinc-500 mt-1">Here's what's happening with your account today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {[
            { label: 'Total Sessions', value: '1,284', change: '+12.5%', color: 'text-emerald-600' },
            { label: 'Active Users', value: '432', change: '+3.2%', color: 'text-emerald-600' },
            { label: 'System Health', value: '99.9%', change: 'Stable', color: 'text-zinc-500' },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm"
            >
              <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">{stat.label}</p>
              <div className="flex items-baseline justify-between mt-2">
                <h2 className="text-3xl font-bold text-zinc-900">{stat.value}</h2>
                <span className={`text-xs font-bold ${stat.color}`}>{stat.change}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-zinc-100 flex items-center justify-between">
              <h3 className="font-bold text-zinc-900">Recent Activity</h3>
              <button className="text-xs font-semibold text-zinc-500 hover:text-zinc-900">View All</button>
            </div>
            <div className="divide-y divide-zinc-50">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="px-6 py-4 flex items-center gap-4 hover:bg-zinc-50 transition-colors cursor-pointer">
                  <div className="w-10 h-10 bg-zinc-100 rounded-xl flex items-center justify-center text-zinc-500">
                    <Settings size={18} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-zinc-900">System update completed</p>
                    <p className="text-xs text-zinc-500">2 hours ago • Version 2.4.0</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-zinc-900 rounded-2xl p-8 text-white flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:bg-white/10 transition-colors"></div>
            <div>
              <h3 className="text-2xl font-bold tracking-tight">Pro Plan Active</h3>
              <p className="text-zinc-400 mt-2 text-sm leading-relaxed max-w-xs">
                You have access to all premium features including advanced analytics and multi-user support.
              </p>
            </div>
            <button className="mt-8 bg-white text-zinc-900 px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-zinc-100 transition-colors w-fit">
              Manage Subscription
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState<string | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('pureauth_user');
    if (savedUser) {
      setUser(savedUser);
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      if (email === 'admin@example.com' && password === 'password') {
        const username = email.split('@')[0];
        localStorage.setItem('pureauth_user', username);
        setUser(username);
        setIsLoggedIn(true);
      } else {
        setError('Invalid email or password. Try admin@example.com / password');
      }
      setIsLoading(false);
    }, 1000);
  };

  const handleLogout = () => {
    localStorage.removeItem('pureauth_user');
    setIsLoggedIn(false);
    setUser(null);
    setEmail('');
    setPassword('');
  };

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900">
      <AnimatePresence mode="wait">
        {!isLoggedIn ? (
          <motion.div
            key="login"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen flex items-center justify-center p-6"
          >
            <div className="w-full max-w-md">
              <div className="text-center mb-10">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-zinc-900 text-white rounded-2xl mb-6 shadow-xl">
                  <Lock size={32} />
                </div>
                <h1 className="text-4xl font-bold tracking-tight text-zinc-900">PureAuth</h1>
                <p className="text-zinc-500 mt-2">Secure client-side authentication demo</p>
              </div>

              <div className="bg-white p-8 rounded-3xl border border-zinc-200 shadow-xl shadow-zinc-200/50">
                <form onSubmit={handleLogin} className="space-y-6">
                  <InputField
                    label="Email Address"
                    type="email"
                    icon={Mail}
                    value={email}
                    onChange={setEmail}
                    placeholder="admin@example.com"
                  />
                  
                  <InputField
                    label="Password"
                    type="password"
                    icon={Lock}
                    value={password}
                    onChange={setPassword}
                    placeholder="••••••••"
                  />

                  {error && (
                    <motion.p 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs font-bold text-red-500 bg-red-50 p-3 rounded-xl border border-red-100"
                    >
                      {error}
                    </motion.p>
                  )}

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-zinc-900 text-white py-3 rounded-xl font-bold text-sm hover:bg-zinc-800 transition-all shadow-lg shadow-zinc-900/20 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isLoading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <LogIn size={18} />
                        Sign In
                      </>
                    )}
                  </button>
                </form>

                <div className="mt-8 pt-8 border-t border-zinc-100 text-center">
                  <p className="text-sm text-zinc-500">
                    Don't have an account? <button className="font-bold text-zinc-900 hover:underline">Create one</button>
                  </p>
                </div>
              </div>
              
              <p className="text-center mt-8 text-xs text-zinc-400 uppercase tracking-widest font-semibold">
                Demo Credentials: admin@example.com / password
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Dashboard user={user || 'User'} onLogout={handleLogout} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
