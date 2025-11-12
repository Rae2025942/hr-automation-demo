import { Link } from 'react-router-dom'
import { ArrowLeft, Bell, AlertTriangle, Clock, FileWarning, UserX, Calendar, TrendingDown, Sparkles } from 'lucide-react'

function SmartAlerts() {
  const alerts = [
    {
      id: 1,
      type: 'contract',
      severity: 'high',
      title: 'Employee contract expiring in 14 days',
      description: 'John Smith - Contract expires on December 20, 2024',
      employee: 'John Smith',
      department: 'Engineering',
      dueDate: '2024-12-20',
      status: 'pending',
      icon: Calendar,
      color: 'red'
    },
    {
      id: 2,
      type: 'probation',
      severity: 'medium',
      title: 'Employee on probation ending soon',
      description: 'Sarah Johnson - Probation period ends on December 18, 2024',
      employee: 'Sarah Johnson',
      department: 'Sales',
      dueDate: '2024-12-18',
      status: 'pending',
      icon: Clock,
      color: 'orange'
    },
    {
      id: 3,
      type: 'attendance',
      severity: 'medium',
      title: 'Low attendance alert',
      description: 'Mike Davis - Attendance below 80% for the past month',
      employee: 'Mike Davis',
      department: 'Operations',
      dueDate: '2024-12-15',
      status: 'pending',
      icon: TrendingDown,
      color: 'yellow'
    },
    {
      id: 4,
      type: 'documents',
      severity: 'low',
      title: 'Missing documents',
      description: 'Emily Wilson - Missing: Tax forms and medical certificate',
      employee: 'Emily Wilson',
      department: 'Marketing',
      dueDate: '2024-12-22',
      status: 'pending',
      icon: FileWarning,
      color: 'blue'
    },
    {
      id: 5,
      type: 'contract',
      severity: 'high',
      title: 'Employee contract expiring in 21 days',
      description: 'Robert Brown - Contract expires on December 27, 2024',
      employee: 'Robert Brown',
      department: 'Finance',
      dueDate: '2024-12-27',
      status: 'pending',
      icon: Calendar,
      color: 'red'
    },
    {
      id: 6,
      type: 'documents',
      severity: 'low',
      title: 'Document renewal due',
      description: 'Lisa Anderson - Security clearance expires on January 5, 2025',
      employee: 'Lisa Anderson',
      department: 'IT',
      dueDate: '2025-01-05',
      status: 'pending',
      icon: FileWarning,
      color: 'blue'
    }
  ]

  const getSeverityBadge = (severity) => {
    const styles = {
      high: 'bg-red-100 text-red-800 border-red-200',
      medium: 'bg-orange-100 text-orange-800 border-orange-200',
      low: 'bg-blue-100 text-blue-800 border-blue-200'
    }
    return styles[severity] || styles.low
  }

  const getStatusBadge = (status) => {
    return status === 'pending' 
      ? 'bg-yellow-100 text-yellow-800 border-yellow-200'
      : 'bg-green-100 text-green-800 border-green-200'
  }

  const getIconClasses = (color) => {
    const classes = {
      red: { bg: 'bg-red-100', text: 'text-red-600', border: 'border-red-500' },
      orange: { bg: 'bg-orange-100', text: 'text-orange-600', border: 'border-orange-500' },
      yellow: { bg: 'bg-yellow-100', text: 'text-yellow-600', border: 'border-yellow-500' },
      blue: { bg: 'bg-blue-100', text: 'text-blue-600', border: 'border-blue-500' }
    }
    return classes[color] || classes.blue
  }

  const stats = {
    total: alerts.length,
    high: alerts.filter(a => a.severity === 'high').length,
    medium: alerts.filter(a => a.severity === 'medium').length,
    low: alerts.filter(a => a.severity === 'low').length
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50 to-red-50">
      {/* Header */}
      <nav className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Link to="/" className="flex items-center space-x-2 mr-8 text-gray-600 hover:text-orange-600 transition">
              <ArrowLeft className="h-5 w-5" />
              <span>Back</span>
            </Link>
            <div className="flex items-center space-x-2">
              <Bell className="h-8 w-8 text-orange-600" />
              <span className="text-xl font-bold text-gray-900">Smart HR Alerts</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Alerts</p>
                <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <Bell className="h-8 w-8 text-gray-400" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">High Priority</p>
                <p className="text-3xl font-bold text-red-600">{stats.high}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Medium</p>
                <p className="text-3xl font-bold text-orange-600">{stats.medium}</p>
              </div>
              <Clock className="h-8 w-8 text-orange-500" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Low Priority</p>
                <p className="text-3xl font-bold text-blue-600">{stats.low}</p>
              </div>
              <FileWarning className="h-8 w-8 text-blue-500" />
            </div>
          </div>
        </div>

        {/* Alerts Table */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="px-6 py-4 bg-gradient-to-r from-orange-500 to-red-500">
            <h2 className="text-xl font-bold text-white">Active Alerts</h2>
            <p className="text-orange-100 text-sm">Proactive notifications for HR actions</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Alert</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Employee</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Department</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Due Date</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Severity</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {alerts.map((alert) => {
                  const Icon = alert.icon
                  const iconClasses = getIconClasses(alert.color)
                  return (
                    <tr key={alert.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className={`p-2 rounded-lg ${iconClasses.bg}`}>
                            <Icon className={`h-5 w-5 ${iconClasses.text}`} />
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{alert.title}</div>
                            <div className="text-sm text-gray-500">{alert.description}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{alert.employee}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-600">{alert.department}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-600">{alert.dueDate}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${getSeverityBadge(alert.severity)}`}>
                          {alert.severity.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${getStatusBadge(alert.status)}`}>
                          {alert.status.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                          View Details
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Alert Cards View (Alternative) */}
        <div className="mt-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Alert Details</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {alerts.slice(0, 6).map((alert) => {
              const Icon = alert.icon
              const iconClasses = getIconClasses(alert.color)
              return (
                <div key={alert.id} className={`bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow border-l-4 ${iconClasses.border}`}>
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-lg ${iconClasses.bg}`}>
                      <Icon className={`h-6 w-6 ${iconClasses.text}`} />
                    </div>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getSeverityBadge(alert.severity)}`}>
                      {alert.severity}
                    </span>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">{alert.title}</h4>
                  <p className="text-sm text-gray-600 mb-4">{alert.description}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <span className="text-xs text-gray-500">Due: {alert.dueDate}</span>
                    <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                      Take Action →
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SmartAlerts

