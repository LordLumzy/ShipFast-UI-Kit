import { useState } from 'react'

const tabs = ['Overview', 'Analytics', 'Reports', 'Settings']
const navItems = ['Dashboard', 'Analytics', 'Projects', 'Tasks', 'Team', 'Messages', 'Calendar', 'Files']
const recentActivities = [
  { user: 'Sarah Chen', action: 'completed task', item: 'Landing page redesign', time: '2m ago', avatar: 'SC' },
  { user: 'Marcus Johnson', action: 'uploaded', item: 'Q4_Financial_Report.xlsx', time: '15m ago', avatar: 'MJ' },
  { user: 'Priya Patel', action: 'commented on', item: 'API Integration Project', time: '1h ago', avatar: 'PP' },
  { user: 'Alex Kim', action: 'created', item: 'New Sprint #24', time: '2h ago', avatar: 'AK' },
]
const tasks = [
  { title: 'Review pull requests', priority: 'high', status: 'In Progress', tag: 'Development' },
  { title: 'Update documentation', priority: 'medium', status: 'Todo', tag: 'Writing' },
  { title: 'Design system audit', priority: 'low', status: 'Done', tag: 'Design' },
  { title: 'Client feedback review', priority: 'high', status: 'In Progress', tag: 'Design' },
  { title: 'API endpoint testing', priority: 'medium', status: 'Todo', tag: 'Development' },
]
const metrics = [
  { label: 'Active Projects', value: '12', change: '+2', up: true },
  { label: 'Tasks Completed', value: '47', change: '+12', up: true },
  { label: 'Team Velocity', value: '89%', change: '+5%', up: true },
  { label: 'On-time Delivery', value: '94%', change: '-1%', up: false },
]

export default function Dashboard() {
  const [active, setActive] = useState('Overview')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [selectedTab, setSelectedTab] = useState('Overview')

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-white border-r border-slate-200 flex flex-col transition-all duration-300`}>
        <div className="h-16 border-b border-slate-200 flex items-center px-4 gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm shrink-0">R</div>
          {sidebarOpen && <span className="font-semibold text-slate-800 text-sm">ReactDash</span>}
        </div>
        <nav className="flex-1 py-4">
          {navItems.map((item, i) => (
            <button key={i} onClick={() => setSelectedTab(item)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${selectedTab === item ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600' : 'text-slate-600 hover:bg-slate-50'}`}>
              <span className="w-5 h-5 bg-slate-200 rounded text-xs flex items-center justify-center shrink-0">{item[0]}</span>
              {sidebarOpen && <span>{item}</span>}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-slate-300 rounded-full flex items-center justify-center text-slate-600 text-xs font-medium shrink-0">YO</div>
            {sidebarOpen && <div className="text-xs"><p className="font-medium text-slate-700">Your Name</p><p className="text-slate-400">Admin</p></div>}
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-500">☰</button>
            <div className="relative">
              <input type="text" placeholder="Search anything..." className="w-80 pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <span className="absolute left-3 top-2.5 text-slate-400 text-xs">🔍</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500 relative">🔔<span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span></button>
            <button className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500">⚙️</button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">+ New Project</button>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 p-6 overflow-auto">
          {/* Tabs */}
          <div className="flex gap-1 mb-6 bg-slate-100 p-1 rounded-lg w-fit">
            {tabs.map(t => (
              <button key={t} onClick={() => setActive(t)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${active === t ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>{t}</button>
            ))}
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            {metrics.map((m, i) => (
              <div key={i} className="bg-white rounded-xl p-5 border border-slate-200">
                <p className="text-xs text-slate-500 font-medium mb-2">{m.label}</p>
                <div className="flex items-end justify-between">
                  <p className="text-2xl font-bold text-slate-800">{m.value}</p>
                  <span className={`text-xs font-medium ${m.up ? 'text-green-600' : 'text-red-500'}`}>{m.change}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-3 gap-6">
            {/* Task List */}
            <div className="col-span-2 bg-white rounded-xl border border-slate-200">
              <div className="p-5 border-b border-slate-200 flex justify-between items-center">
                <h3 className="font-semibold text-slate-800">Recent Tasks</h3>
                <button className="text-xs text-blue-600 font-medium">View All →</button>
              </div>
              <div className="divide-y divide-slate-100">
                {tasks.map((task, i) => (
                  <div key={i} className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded border-2 border-slate-300 shrink-0"></div>
                      <div>
                        <p className="text-sm font-medium text-slate-700">{task.title}</p>
                        <span className="text-xs text-slate-400">{task.tag}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${task.priority === 'high' ? 'bg-red-50 text-red-600' : task.priority === 'medium' ? 'bg-amber-50 text-amber-600' : 'bg-slate-100 text-slate-500'}`}>{task.priority}</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${task.status === 'Done' ? 'bg-green-50 text-green-600' : task.status === 'In Progress' ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-500'}`}>{task.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity */}
            <div className="bg-white rounded-xl border border-slate-200">
              <div className="p-5 border-b border-slate-200"><h3 className="font-semibold text-slate-800">Activity</h3></div>
              <div className="p-4 space-y-4">
                {recentActivities.map((a, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-7 h-7 bg-slate-100 rounded-full flex items-center justify-center text-xs font-medium text-slate-600 shrink-0">{a.avatar}</div>
                    <div><p className="text-xs text-slate-600"><span className="font-medium text-slate-700">{a.user}</span> {a.action} <span className="font-medium text-slate-700">{a.item}</span></p><p className="text-xs text-slate-400 mt-0.5">{a.time}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-6 flex items-center justify-between text-xs text-slate-400">
            <p>© 2025 ReactDash UI Kit. Dashboard Components Library.</p>
            <p>Built with React + Tailwind CSS</p>
          </div>
        </div>
      </main>
    </div>
  )
}
