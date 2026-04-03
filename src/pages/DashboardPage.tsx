import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Calendar, 
  CheckSquare, 
  BarChart3, 
  Settings, 
  LogOut, 
  Bell, 
  Search,
  Plus,
  Clock,
  AlertCircle,
  Sparkles,
  ChevronRight,
  MoreVertical
} from 'lucide-react';
import { Logo } from '../components/Logo';

interface Task {
  id: string;
  title: string;
  deadline: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Pending' | 'Completed';
}

export const DashboardPage: React.FC = () => {
  const [tasks] = useState<Task[]>([
    { id: '1', title: 'Database Assignment', deadline: 'Tomorrow', priority: 'High', status: 'Pending' },
    { id: '2', title: 'Java Project', deadline: '5 days', priority: 'Medium', status: 'Pending' },
    { id: '3', title: 'UI Design System', deadline: 'Today', priority: 'High', status: 'Pending' },
    { id: '4', title: 'Math Quiz', deadline: '3 days', priority: 'Low', status: 'Pending' },
  ]);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'text-red-500 bg-red-50';
      case 'Medium': return 'text-orange-500 bg-orange-50';
      case 'Low': return 'text-blue-500 bg-blue-50';
      default: return 'text-slate-500 bg-slate-50';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 bg-white border-r border-slate-200 flex-col sticky top-0 h-screen">
        <div className="p-6">
          <Link to="/" className="flex items-center gap-3">
            <Logo />
            <span className="text-xl font-bold tracking-tight text-primary">TimeTrack</span>
          </Link>
        </div>

        <nav className="flex-1 px-4 space-y-1 mt-4">
          {[
            { icon: <LayoutDashboard size={20} />, label: 'Dashboard', active: true },
            { icon: <Calendar size={20} />, label: 'Calendar', active: false },
            { icon: <CheckSquare size={20} />, label: 'Tasks', active: false },
            { icon: <BarChart3 size={20} />, label: 'Analytics', active: false },
          ].map((item) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                item.active 
                  ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                  : 'text-text-secondary hover:bg-slate-50 hover:text-primary'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-text-secondary hover:bg-red-50 hover:text-red-500 transition-all">
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 lg:p-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-extrabold text-primary">Welcome back, Alex! 👋</h1>
            <p className="text-text-secondary text-sm font-medium">You have 3 high priority tasks today.</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
              <input 
                type="text" 
                placeholder="Search tasks..." 
                className="bg-white border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-accent/10 w-64"
              />
            </div>
            <button className="p-2.5 bg-white border border-slate-200 rounded-xl text-text-secondary hover:text-primary transition-all relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <div className="h-10 w-10 rounded-xl bg-accent text-white flex items-center justify-center font-bold shadow-lg shadow-accent/20">
              A
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Left Column - Tasks */}
          <div className="xl:col-span-2 space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: 'Total Tasks', value: '12', icon: <CheckSquare className="text-blue-500" /> },
                { label: 'In Progress', value: '5', icon: <Clock className="text-orange-500" /> },
                { label: 'Completed', value: '7', icon: <CheckCircle2 className="text-accent" /> },
              ].map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 rounded-lg bg-slate-50">{stat.icon}</div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Stats</span>
                  </div>
                  <div className="text-2xl font-extrabold text-primary">{stat.value}</div>
                  <div className="text-sm font-medium text-text-secondary">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Tasks List */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-primary">Assignment List</h2>
                <button className="flex items-center gap-2 bg-accent text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-accent/90 transition-all active:scale-95">
                  <Plus size={18} />
                  New Task
                </button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-50/50 text-xs font-bold text-slate-400 uppercase tracking-wider">
                      <th className="px-6 py-4">Task</th>
                      <th className="px-6 py-4">Deadline</th>
                      <th className="px-6 py-4">Priority</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {tasks.map((task) => (
                      <tr key={task.id} className="hover:bg-slate-50/50 transition-colors group">
                        <td className="px-6 py-4">
                          <div className="font-bold text-primary text-sm">{task.title}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2 text-sm font-medium text-text-secondary">
                            <Calendar size={14} className="text-slate-400" />
                            {task.deadline}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getPriorityColor(task.priority)}`}>
                            {task.priority}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2 text-sm font-medium text-text-secondary">
                            <div className="w-2 h-2 rounded-full bg-orange-400" />
                            {task.status}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="p-1 text-slate-400 hover:text-primary transition-colors">
                            <MoreVertical size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="p-4 bg-slate-50/50 text-center">
                <button className="text-sm font-bold text-accent hover:underline">View all assignments</button>
              </div>
            </div>
          </div>

          {/* Right Column - AI & Suggestions */}
          <div className="space-y-8">
            {/* Smart Suggestion (AI Feature) */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-primary rounded-3xl p-6 text-white relative overflow-hidden shadow-xl shadow-primary/20"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 rounded-full -mr-16 -mt-16 blur-2xl" />
              
              <div className="flex items-center gap-2 mb-4 relative z-10">
                <div className="bg-accent p-1.5 rounded-lg">
                  <Sparkles size={18} className="text-white" />
                </div>
                <span className="text-sm font-bold tracking-wider uppercase">Smart Suggestion</span>
              </div>

              <p className="text-lg font-bold leading-relaxed relative z-10">
                👉 "Start Database assignment today. Deadline is near."
              </p>

              <button className="mt-6 w-full bg-white text-primary py-3 rounded-xl text-sm font-bold hover:bg-slate-100 transition-all flex items-center justify-center gap-2 relative z-10">
                Take Action
                <ChevronRight size={16} />
              </button>
            </motion.div>

            {/* Upcoming Deadlines */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
              <h3 className="text-lg font-extrabold text-primary mb-6 flex items-center gap-2">
                <AlertCircle size={20} className="text-red-500" />
                Urgent Deadlines
              </h3>
              
              <div className="space-y-4">
                {tasks.filter(t => t.priority === 'High').map((task) => (
                  <div key={task.id} className="flex items-start gap-4 p-4 rounded-2xl bg-red-50/50 border border-red-100">
                    <div className="h-10 w-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                      <Clock size={20} />
                    </div>
                    <div>
                      <div className="font-bold text-primary text-sm">{task.title}</div>
                      <div className="text-xs font-medium text-red-500 mt-1">Due {task.deadline}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Productivity Tip */}
            <div className="bg-accent/5 rounded-3xl p-6 border border-accent/10">
              <h3 className="text-sm font-bold text-accent uppercase tracking-widest mb-3">Pro Tip</h3>
              <p className="text-sm font-medium text-primary leading-relaxed">
                Try the Pomodoro technique for your Java project. Work for 25 mins, break for 5. It boosts focus!
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const CheckCircle2 = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
    <path d="m9 12 2 2 4-4"/>
  </svg>
);
