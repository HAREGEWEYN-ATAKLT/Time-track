import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Calendar as CalendarIcon, 
  CheckSquare, 
  BarChart3, 
  LogOut, 
  Bell, 
  Search,
  Plus,
  Clock,
  AlertCircle,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  MoreVertical,
  X,
  CalendarDays,
  TrendingUp,
  Target,
  CheckCircle2,
  Check,
  Trash2,
  BellOff
} from 'lucide-react';
import { Logo } from '../components/Logo';

interface Milestone {
  id: string;
  title: string;
  completed: boolean;
  day: string;
}

interface Task {
  id: string;
  title: string;
  deadline: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Pending' | 'Completed';
  milestones?: Milestone[];
}

interface Notification {
  id: string;
  message: string;
  time: string;
  read: boolean;
}

const NewTaskModal: React.FC<{ 
  isOpen: boolean; 
  onClose: () => void; 
  onAdd: (task: Omit<Task, 'id'>) => void 
}> = ({ isOpen, onClose, onAdd }) => {
  const [title, setTitle] = useState('');
  const [deadline, setDeadline] = useState('');
  const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [status, setStatus] = useState<'Pending' | 'Completed'>('Pending');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }} 
        onClick={onClose} 
        className="absolute inset-0 bg-primary/40 backdrop-blur-sm" 
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }} 
        animate={{ opacity: 1, scale: 1, y: 0 }} 
        exit={{ opacity: 0, scale: 0.95, y: 20 }} 
        className="relative w-full max-w-md bg-white rounded-3xl p-8 shadow-2xl"
      >
        <button onClick={onClose} className="absolute right-6 top-6 text-text-secondary hover:text-primary transition-colors">
          <X size={24} />
        </button>
        <h2 className="text-2xl font-extrabold text-primary mb-6">Add New Task</h2>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-bold text-primary block mb-2">Task Title</label>
            <input 
              type="text" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Database Assignment" 
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 px-4 text-sm outline-none focus:ring-2 focus:ring-accent/20"
            />
          </div>
          <div>
            <label className="text-sm font-bold text-primary block mb-2">Deadline</label>
            <input 
              type="text" 
              value={deadline} 
              onChange={(e) => setDeadline(e.target.value)}
              placeholder="e.g. Tomorrow or 5 days" 
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 px-4 text-sm outline-none focus:ring-2 focus:ring-accent/20"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-bold text-primary block mb-2">Priority</label>
              <select 
                value={priority} 
                onChange={(e) => setPriority(e.target.value as any)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 px-4 text-sm outline-none focus:ring-2 focus:ring-accent/20"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-bold text-primary block mb-2">Status</label>
              <select 
                value={status} 
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 px-4 text-sm outline-none focus:ring-2 focus:ring-accent/20"
              >
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>
          <button 
            onClick={() => {
              if (title && deadline) {
                onAdd({ title, deadline, priority, status });
                setTitle('');
                setDeadline('');
                onClose();
              }
            }}
            className="w-full bg-accent text-white py-4 rounded-xl text-sm font-bold shadow-lg shadow-accent/20 hover:bg-accent/90 transition-all mt-4"
          >
            Create Task
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export const DashboardPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'Dashboard' | 'Calendar' | 'Tasks' | 'Analytics'>('Dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [isNewTaskModalOpen, setIsNewTaskModalOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [highlightedTaskId, setHighlightedTaskId] = useState<string | null>(null);
  const [userName, setUserName] = useState('Alex');
  const [tasks, setTasks] = useState<Task[]>([
    { 
      id: '1', 
      title: 'Database Assignment', 
      deadline: 'Tomorrow', 
      priority: 'High', 
      status: 'Pending',
      milestones: [
        { id: 'm1', title: 'ER Diagram', completed: true, day: 'Monday' },
        { id: 'm2', title: 'Normalization', completed: false, day: 'Tuesday' },
        { id: 'm3', title: 'SQL Queries', completed: false, day: 'Wednesday' },
      ]
    },
    { 
      id: '2', 
      title: 'Java Project', 
      deadline: '5 days', 
      priority: 'Medium', 
      status: 'Pending',
      milestones: [
        { id: 'm4', title: 'Setup Environment', completed: true, day: 'Monday' },
        { id: 'm5', title: 'Class Structure', completed: true, day: 'Tuesday' },
        { id: 'm6', title: 'Implement Logic', completed: false, day: 'Wednesday' },
      ]
    },
    { id: '3', title: 'UI Design System', deadline: 'Today', priority: 'High', status: 'Pending' },
    { id: '4', title: 'Math Quiz', deadline: '3 days', priority: 'Low', status: 'Pending' },
  ]);

  useEffect(() => {
    const savedName = localStorage.getItem('userName');
    if (savedName) {
      setUserName(savedName);
    }
  }, []);

  const [notifications, setNotifications] = useState<Notification[]>([
    { id: '1', message: 'Database Assignment is due tomorrow!', time: '2h ago', read: false },
    { id: '2', message: 'You completed 5 tasks this week. Great job!', time: '1d ago', read: true },
  ]);

  const filteredTasks = useMemo(() => {
    const priorityOrder = { 'High': 0, 'Medium': 1, 'Low': 2 };
    return tasks
      .filter(task => task.title.toLowerCase().includes(searchQuery.toLowerCase()))
      .sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
  }, [tasks, searchQuery]);

  const stats = useMemo(() => ({
    total: tasks.length,
    inProgress: tasks.filter(t => t.status === 'Pending').length,
    completed: tasks.filter(t => t.status === 'Completed').length,
  }), [tasks]);

  const handleAddTask = (newTask: Omit<Task, 'id'>) => {
    setTasks(prev => [...prev, { ...newTask, id: Math.random().toString(36).substr(2, 9) }]);
  };

  const toggleTaskStatus = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: t.status === 'Pending' ? 'Completed' : 'Pending' } : t));
  };

  const toggleMilestone = (taskId: string, milestoneId: string) => {
    setTasks(prev => prev.map(task => {
      if (task.id === taskId && task.milestones) {
        return {
          ...task,
          milestones: task.milestones.map(m => 
            m.id === milestoneId ? { ...m, completed: !m.completed } : m
          )
        };
      }
      return task;
    }));
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleTakeAction = () => {
    const dbTask = tasks.find(t => t.title.includes('Database'));
    if (dbTask) {
      setHighlightedTaskId(dbTask.id);
      setTimeout(() => setHighlightedTaskId(null), 3000);
      setActiveTab('Dashboard');
      // Scroll to the task list if needed
      document.getElementById('assignment-list')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'text-red-500 bg-red-50';
      case 'Medium': return 'text-orange-500 bg-orange-50';
      case 'Low': return 'text-blue-500 bg-blue-50';
      default: return 'text-slate-500 bg-slate-50';
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'Calendar':
        return (
          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm min-h-[500px]">
            <div className="flex items-center justify-between mb-8 text-left">
              <h2 className="text-2xl font-extrabold text-primary">Study Calendar</h2>
              <div className="flex gap-2">
                <button className="p-2 rounded-xl hover:bg-slate-50 text-primary transition-colors"><ChevronLeft size={20} /></button>
                <span className="text-lg font-bold text-primary px-4">April 2026</span>
                <button className="p-2 rounded-xl hover:bg-slate-50 text-primary transition-colors"><ChevronRight size={20} /></button>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="text-center text-xs font-bold text-slate-400 uppercase py-2">{day}</div>
              ))}
              {Array.from({ length: 30 }).map((_, i) => {
                const day = i + 1;
                const hasTask = tasks.some(t => t.deadline.includes(day.toString()) || (day === 4 && t.deadline === 'Tomorrow'));
                return (
                  <div 
                    key={i} 
                    className={`aspect-square rounded-2xl border border-slate-50 p-2 flex flex-col items-center justify-between cursor-pointer transition-all hover:border-accent/30 hover:bg-accent/5 ${day === 3 ? 'bg-accent/10 border-accent/20' : ''}`}
                  >
                    <span className={`text-sm font-bold ${day === 3 ? 'text-accent' : 'text-primary'}`}>{day}</span>
                    {hasTask && <div className="w-1.5 h-1.5 rounded-full bg-accent shadow-sm shadow-accent/50" />}
                  </div>
                );
              })}
            </div>
          </div>
        );
      case 'Tasks':
        return (
          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm min-h-[500px]">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-extrabold text-primary text-left">All Tasks</h2>
              <div className="flex bg-slate-50 p-1 rounded-xl">
                {['All', 'Pending', 'Completed'].map((filter) => (
                  <button 
                    key={filter}
                    className="px-4 py-2 rounded-lg text-xs font-bold text-text-secondary hover:text-primary transition-colors"
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              {tasks.map(task => (
                <div key={task.id} className="flex items-center justify-between p-5 rounded-2xl border border-slate-50 hover:border-accent/20 hover:bg-slate-50/50 transition-all group">
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => toggleTaskStatus(task.id)}
                      className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${task.status === 'Completed' ? 'bg-accent border-accent text-white' : 'border-slate-200 hover:border-accent'}`}
                    >
                      {task.status === 'Completed' && <Check size={14} />}
                    </button>
                    <div>
                      <h3 className={`font-bold text-primary ${task.status === 'Completed' ? 'line-through opacity-50' : ''}`}>{task.title}</h3>
                      <p className="text-xs font-medium text-text-secondary mt-1">Due {task.deadline} • {task.priority} Priority</p>
                    </div>
                  </div>
                  <button className="p-2 text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100">
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
      case 'Analytics':
        return (
          <div className="space-y-8">
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
              <h2 className="text-2xl font-extrabold text-primary mb-8">Productivity Insights</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-8 rounded-[2rem] bg-accent/5 border border-accent/10 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full -mr-16 -mt-16 blur-3xl" />
                  <TrendingUp size={40} className="text-accent mb-6" />
                  <h3 className="text-xl font-extrabold text-primary mb-2">Focus Score</h3>
                  <p className="text-sm font-medium text-text-secondary mb-6">Your concentration level based on task completion speed.</p>
                  <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '85%' }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-full bg-accent shadow-lg shadow-accent/20" 
                    />
                  </div>
                  <div className="flex justify-between mt-3">
                    <span className="text-sm font-black text-accent">85%</span>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Excellent</span>
                  </div>
                </div>
                <div className="p-8 rounded-[2rem] bg-primary/5 border border-primary/10 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16 blur-3xl" />
                  <Target size={40} className="text-primary mb-6" />
                  <h3 className="text-xl font-extrabold text-primary mb-2">Goal Completion</h3>
                  <p className="text-sm font-medium text-text-secondary mb-6">Percentage of weekly milestones achieved on time.</p>
                  <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '70%' }}
                      transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                      className="h-full bg-primary shadow-lg shadow-primary/20" 
                    />
                  </div>
                  <div className="flex justify-between mt-3">
                    <span className="text-sm font-black text-primary">70%</span>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Good</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
              <h3 className="text-lg font-extrabold text-primary mb-6">Weekly Activity</h3>
              <div className="flex items-end justify-between h-48 gap-2">
                {[40, 70, 45, 90, 65, 80, 30].map((height, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-3">
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: `${height}%` }}
                      transition={{ duration: 1, ease: "easeOut", delay: i * 0.1 }}
                      className={`w-full max-w-[40px] rounded-t-xl transition-all hover:opacity-80 cursor-pointer ${i === 3 ? 'bg-accent shadow-lg shadow-accent/20' : 'bg-slate-200'}`}
                    />
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* Left Column - Tasks */}
            <div className="xl:col-span-2 space-y-8">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { label: 'Total Tasks', value: stats.total, icon: <CheckSquare className="text-blue-500" /> },
                  { label: 'In Progress', value: stats.inProgress, icon: <Clock className="text-orange-500" /> },
                  { label: 'Completed', value: stats.completed, icon: <CheckCircle2 className="text-accent" /> },
                ].map((stat, i) => (
                  <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2 rounded-lg bg-slate-50">{stat.icon}</div>
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Status</span>
                    </div>
                    <div className="text-2xl font-extrabold text-primary">{stat.value}</div>
                    <div className="text-sm font-medium text-text-secondary">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Tasks List */}
              <div id="assignment-list" className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                  <h2 className="text-lg font-extrabold text-primary">Assignment List</h2>
                  <button 
                    onClick={() => setIsNewTaskModalOpen(true)}
                    className="flex items-center gap-2 bg-accent text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-accent/90 transition-all active:scale-95"
                  >
                    <Plus size={18} />
                    New Task
                  </button>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-slate-50/50 text-xs font-bold text-slate-400 uppercase tracking-wider">
                        <th className="px-6 py-4">TASK</th>
                        <th className="px-6 py-4">DEADLINE</th>
                        <th className="px-6 py-4">PRIORITY</th>
                        <th className="px-6 py-4">STATUS</th>
                        <th className="px-6 py-4"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {filteredTasks.length > 0 ? (
                        filteredTasks.map((task) => (
                          <tr 
                            key={task.id} 
                            className={`hover:bg-slate-50/50 transition-all group ${highlightedTaskId === task.id ? 'bg-accent/10 ring-2 ring-accent ring-inset' : ''}`}
                          >
                            <td className="px-6 py-4">
                              <div className="font-bold text-primary text-sm">{task.title}</div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2 text-sm font-medium text-text-secondary">
                                <CalendarIcon size={14} className="text-slate-400" />
                                {task.deadline}
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getPriorityColor(task.priority)}`}>
                                {task.priority}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <button 
                                onClick={() => toggleTaskStatus(task.id)}
                                className="flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-primary transition-colors"
                              >
                                <div className={`w-2 h-2 rounded-full ${task.status === 'Completed' ? 'bg-accent' : 'bg-orange-400'}`} />
                                {task.status}
                              </button>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <button className="p-1 text-slate-400 hover:text-primary transition-colors">
                                <MoreVertical size={18} />
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="px-6 py-12 text-center">
                            <div className="flex flex-col items-center justify-center text-text-secondary">
                              <AlertCircle size={32} className="mb-2 opacity-20" />
                              <p className="font-bold text-lg">No tasks found</p>
                              <p className="text-sm">We couldn't find any tasks matching "{searchQuery}"</p>
                              <button onClick={() => setSearchQuery('')} className="text-accent text-sm mt-4 font-bold hover:underline">Clear search</button>
                            </div>
                          </td>
                        </tr>
                      )}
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
                className="bg-[#1E3A8A] rounded-[2rem] p-8 text-white relative overflow-hidden shadow-2xl shadow-primary/30"
              >
                <div className="absolute top-0 right-0 w-48 h-48 bg-accent/20 rounded-full -mr-24 -mt-24 blur-3xl" />
                
                <div className="flex items-center gap-3 mb-6 relative z-10">
                  <div className="bg-accent p-2 rounded-xl">
                    <Sparkles size={20} className="text-white" />
                  </div>
                  <span className="text-xs font-bold tracking-[0.2em] uppercase opacity-80">Smart Suggestion</span>
                </div>

                <p className="text-xl font-bold leading-relaxed mb-8 relative z-10">
                  👉 "Start Database assignment today. Deadline is near."
                </p>

                <button 
                  onClick={handleTakeAction}
                  className="w-full bg-white text-primary py-4 rounded-2xl text-sm font-extrabold hover:bg-slate-100 transition-all flex items-center justify-center gap-2 relative z-10 shadow-lg"
                >
                  Take Action
                  <ChevronRight size={18} />
                </button>
              </motion.div>

              {/* Upcoming Deadlines */}
              <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm">
                <h3 className="text-lg font-extrabold text-primary mb-8 flex items-center gap-3">
                  <AlertCircle size={24} className="text-red-500" />
                  Urgent Deadlines
                </h3>
                
                <div className="space-y-6">
                  {tasks.filter(t => t.priority === 'High' && t.status === 'Pending').slice(0, 2).map((task) => (
                    <div key={task.id} className="flex items-center gap-5 p-5 rounded-3xl bg-red-50/30 border border-red-100/50 group hover:bg-red-50 transition-colors cursor-pointer">
                      <div className="h-12 w-12 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 transition-transform">
                        <Clock size={24} />
                      </div>
                      <div>
                        <div className="font-extrabold text-primary text-base">{task.title}</div>
                        <div className="text-xs font-bold text-red-500 mt-1 uppercase tracking-wider">Due {task.deadline}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Daily Milestones */}
              <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm">
                <h3 className="text-lg font-extrabold text-primary mb-8 flex items-center gap-3">
                  <Target size={24} className="text-accent" />
                  Daily Milestones
                </h3>
                
                <div className="space-y-6">
                  {tasks.filter(t => t.milestones).map(task => (
                    <div key={task.id} className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-slate-400 uppercase tracking-widest">{task.title}</span>
                        <span className="text-[10px] font-bold text-accent bg-accent/10 px-2 py-0.5 rounded-full">
                          {task.milestones?.filter(m => m.completed).length}/{task.milestones?.length}
                        </span>
                      </div>
                      <div className="space-y-2">
                        {task.milestones?.map(milestone => (
                          <button 
                            key={milestone.id}
                            onClick={() => toggleMilestone(task.id, milestone.id)}
                            className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors group text-left"
                          >
                            <div className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-all ${milestone.completed ? 'bg-accent border-accent text-white' : 'border-slate-200 group-hover:border-accent'}`}>
                              {milestone.completed && <Check size={12} />}
                            </div>
                            <span className={`text-sm font-bold transition-all ${milestone.completed ? 'text-slate-400 line-through' : 'text-primary'}`}>
                              {milestone.title}
                            </span>
                            <span className="ml-auto text-[10px] font-black text-slate-300 uppercase tracking-tighter group-hover:text-slate-400">
                              {milestone.day}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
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
            { icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
            { icon: <CalendarIcon size={20} />, label: 'Calendar' },
            { icon: <CheckSquare size={20} />, label: 'Tasks' },
            { icon: <BarChart3 size={20} />, label: 'Analytics' },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => setActiveTab(item.label as any)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                activeTab === item.label 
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
          <Link 
            to="/" 
            onClick={() => localStorage.removeItem('userName')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-text-secondary hover:bg-red-50 hover:text-red-500 transition-all"
          >
            <LogOut size={20} />
            Logout
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 lg:p-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-extrabold text-primary">Welcome back, {userName}! 👋</h1>
            <p className="text-text-secondary text-sm font-medium">You have {tasks.filter(t => t.priority === 'High' && t.status === 'Pending').length} high priority tasks today.</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tasks..." 
                className="bg-white border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-accent/10 w-64"
              />
            </div>
            <div className="relative">
              <button 
                onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                className="p-2.5 bg-white border border-slate-200 rounded-xl text-text-secondary hover:text-primary transition-all relative"
              >
                <Bell size={20} />
                {notifications.some(n => !n.read) && (
                  <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
                )}
              </button>
              
              <AnimatePresence>
                {isNotificationOpen && (
                  <>
                    <div className="fixed inset-0 z-[90]" onClick={() => setIsNotificationOpen(false)} />
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-3 w-80 bg-white rounded-3xl shadow-2xl border border-slate-100 z-[100] overflow-hidden"
                    >
                      <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                        <span className="font-extrabold text-primary text-sm">Notifications</span>
                        <button 
                          onClick={markAllRead}
                          className="text-[10px] font-black text-accent uppercase tracking-widest hover:underline"
                        >
                          Mark all read
                        </button>
                      </div>
                      <div className="max-h-80 overflow-y-auto">
                        {notifications.length > 0 ? (
                          notifications.map(n => (
                            <div 
                              key={n.id} 
                              className={`p-5 border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors relative ${!n.read ? 'bg-accent/5' : ''}`}
                            >
                              {!n.read && <div className="absolute left-2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-accent" />}
                              <p className={`text-sm leading-relaxed ${!n.read ? 'font-bold text-primary' : 'text-text-secondary'}`}>{n.message}</p>
                              <span className="text-[10px] font-bold text-slate-400 mt-2 block uppercase tracking-wider">{n.time}</span>
                            </div>
                          ))
                        ) : (
                          <div className="p-10 text-center text-text-secondary">
                            <BellOff size={32} className="mx-auto mb-3 opacity-20" />
                            <p className="text-sm font-bold">All caught up!</p>
                          </div>
                        )}
                      </div>
                      <div className="p-4 bg-slate-50/50 text-center">
                        <button className="text-xs font-bold text-primary hover:underline">View all notifications</button>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
            <div className="relative">
              <button 
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="h-10 w-10 rounded-xl bg-accent text-white flex items-center justify-center font-bold shadow-lg shadow-accent/20 hover:scale-105 transition-transform"
              >
                {userName.charAt(0).toUpperCase()}
              </button>
              
              <AnimatePresence>
                {isProfileOpen && (
                  <>
                    <div className="fixed inset-0 z-[90]" onClick={() => setIsProfileOpen(false)} />
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-3 w-48 bg-white rounded-2xl shadow-2xl border border-slate-100 z-[100] overflow-hidden"
                    >
                      <div className="p-4 border-b border-slate-50 bg-slate-50/50">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Account</p>
                        <p className="text-sm font-bold text-primary truncate">{userName}</p>
                      </div>
                      <div className="p-2">
                        <button className="w-full text-left px-4 py-2 text-sm font-bold text-text-secondary hover:bg-slate-50 hover:text-primary rounded-xl transition-colors">
                          Profile Settings
                        </button>
                        <button className="w-full text-left px-4 py-2 text-sm font-bold text-text-secondary hover:bg-slate-50 hover:text-primary rounded-xl transition-colors">
                          Help Center
                        </button>
                        <Link 
                          to="/" 
                          onClick={() => {
                            localStorage.removeItem('userName');
                            setIsProfileOpen(false);
                          }}
                          className="w-full flex items-center gap-2 px-4 py-2 text-sm font-bold text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                        >
                          <LogOut size={16} />
                          Logout
                        </Link>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {renderContent()}
      </main>

      <AnimatePresence>
        {isNewTaskModalOpen && (
          <NewTaskModal 
            isOpen={isNewTaskModalOpen} 
            onClose={() => setIsNewTaskModalOpen(false)} 
            onAdd={handleAddTask} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};
