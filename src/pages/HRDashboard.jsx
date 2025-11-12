import { Link } from 'react-router-dom'
import { ArrowLeft, Users, Clock, Calendar, CheckCircle, TrendingUp, MessageCircle, Bell, FileText, Sparkles } from 'lucide-react'

function HRDashboard() {
  const widgets = [
    {
      title: 'Total Employees',
      value: '1,247',
      change: '+12%',
      trend: 'up',
      icon: Users,
      color: 'blue',
      bgGradient: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Pending Requests',
      value: '34',
      change: '-5%',
      trend: 'down',
      icon: Clock,
      color: 'orange',
      bgGradient: 'from-orange-500 to-orange-600'
    },
    {
      title: 'Upcoming Events',
      value: '18',
      change: '+3',
      trend: 'up',
      icon: Calendar,
      color: 'purple',
      bgGradient: 'from-purple-500 to-purple-600'
    },
    {
      title: 'Completed Tasks',
      value: '892',
      change: '+8%',
      trend: 'up',
      icon: CheckCircle,
      color: 'green',
      bgGradient: 'from-green-500 to-green-600'
    }
  ]

  const recentActivities = [
    { id: 1, type: 'onboarding', name: 'Sarah Johnson', action: 'completed onboarding', time: '2 hours ago', icon: CheckCircle, color: 'green', bgClass: 'bg-green-100', textClass: 'text-green-600' },
    { id: 2, type: 'leave', name: 'Mike Davis', action: 'submitted leave request', time: '3 hours ago', icon: Calendar, color: 'blue', bgClass: 'bg-blue-100', textClass: 'text-blue-600' },
    { id: 3, type: 'document', name: 'Emily Wilson', action: 'uploaded contract', time: '5 hours ago', icon: FileText, color: 'purple', bgClass: 'bg-purple-100', textClass: 'text-purple-600' },
    { id: 4, type: 'alert', name: 'John Smith', action: 'contract renewal alert', time: '1 day ago', icon: Bell, color: 'orange', bgClass: 'bg-orange-100', textClass: 'text-orange-600' },
    { id: 5, type: 'message', name: 'Robert Brown', action: 'received WhatsApp notification', time: '1 day ago', icon: MessageCircle, color: 'green', bgClass: 'bg-green-100', textClass: 'text-green-600' }
  ]

  const quickStats = [
    { label: 'Active Employees', value: '1,189', color: 'text-blue-600' },
    { label: 'On Leave', value: '23', color: 'text-orange-600' },
    { label: 'New Hires (This Month)', value: '15', color: 'text-green-600' },
    { label: 'Pending Approvals', value: '12', color: 'text-red-600' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <nav className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <Link to="/" className="flex items-center space-x-2 mr-8 text-gray-600 hover:text-blue-600 transition">
                <ArrowLeft className="h-5 w-5" />
                <span>Back</span>
              </Link>
              <Sparkles className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">HR Dashboard</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/ai-assistant" className="text-gray-600 hover:text-blue-600 transition text-sm">AI Assistant</Link>
              <Link to="/whatsapp" className="text-gray-600 hover:text-blue-600 transition text-sm">WhatsApp</Link>
              <Link to="/alerts" className="text-gray-600 hover:text-blue-600 transition text-sm">Alerts</Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">HR Dashboard Overview</h1>
          <p className="text-gray-600">Welcome back! Here's what's happening in your HR operations.</p>
        </div>

        {/* Main Widgets */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {widgets.map((widget, index) => {
            const Icon = widget.icon
            return (
              <div key={index} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow">
                <div className={`bg-gradient-to-r ${widget.bgGradient} p-6`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white/80 text-sm mb-1">{widget.title}</p>
                      <p className="text-3xl font-bold text-white">{widget.value}</p>
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <div className="mt-4 flex items-center">
                    <TrendingUp className={`h-4 w-4 mr-1 ${widget.trend === 'up' ? 'text-green-200' : 'text-red-200'}`} />
                    <span className={`text-sm font-semibold ${widget.trend === 'up' ? 'text-green-200' : 'text-red-200'}`}>
                      {widget.change}
                    </span>
                    <span className="text-white/60 text-sm ml-2">vs last month</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Quick Stats */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Statistics</h2>
              <div className="grid grid-cols-2 gap-4">
                {quickStats.map((stat, index) => (
                  <div key={index} className="p-4 bg-gray-50 rounded-xl">
                    <p className="text-sm text-gray-600 mb-2">{stat.label}</p>
                    <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activities */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Activities</h2>
              <div className="space-y-4">
                {recentActivities.map((activity) => {
                  const Icon = activity.icon
                  return (
                    <div key={activity.id} className="flex items-center space-x-4 p-4 hover:bg-gray-50 rounded-xl transition-colors">
                      <div className={`${activity.bgClass} p-3 rounded-lg`}>
                        <Icon className={`h-5 w-5 ${activity.textClass}`} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          <span className="font-semibold">{activity.name}</span> {activity.action}
                        </p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
              <div className="space-y-3">
                <Link
                  to="/ai-assistant"
                  className="flex items-center space-x-3 p-4 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors group"
                >
                  <div className="bg-blue-600 p-2 rounded-lg group-hover:scale-110 transition-transform">
                    <Sparkles className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">AI Assistant</p>
                    <p className="text-sm text-gray-600">Chat with HR bot</p>
                  </div>
                </Link>
                <Link
                  to="/whatsapp"
                  className="flex items-center space-x-3 p-4 bg-green-50 hover:bg-green-100 rounded-xl transition-colors group"
                >
                  <div className="bg-green-600 p-2 rounded-lg group-hover:scale-110 transition-transform">
                    <MessageCircle className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">WhatsApp</p>
                    <p className="text-sm text-gray-600">View automation</p>
                  </div>
                </Link>
                <Link
                  to="/alerts"
                  className="flex items-center space-x-3 p-4 bg-orange-50 hover:bg-orange-100 rounded-xl transition-colors group"
                >
                  <div className="bg-orange-600 p-2 rounded-lg group-hover:scale-110 transition-transform">
                    <Bell className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Smart Alerts</p>
                    <p className="text-sm text-gray-600">View all alerts</p>
                  </div>
                </Link>
              </div>
            </div>

            {/* System Status */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl shadow-xl p-6 text-white">
              <h2 className="text-xl font-bold mb-4">System Status</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-blue-100">AI Assistant</span>
                  <span className="bg-green-500 px-2 py-1 rounded-full text-xs font-semibold">Online</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-blue-100">WhatsApp Integration</span>
                  <span className="bg-green-500 px-2 py-1 rounded-full text-xs font-semibold">Active</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-blue-100">Alert System</span>
                  <span className="bg-green-500 px-2 py-1 rounded-full text-xs font-semibold">Running</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-blue-100">Database</span>
                  <span className="bg-green-500 px-2 py-1 rounded-full text-xs font-semibold">Synced</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HRDashboard

