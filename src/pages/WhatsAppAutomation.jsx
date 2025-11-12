import { Link } from 'react-router-dom'
import { ArrowLeft, MessageCircle, Phone, CheckCircle, Clock, Sparkles } from 'lucide-react'

function WhatsAppAutomation() {
  const messageFlows = [
    {
      title: 'Employee Onboarding',
      messages: [
        { type: 'system', text: 'Welcome to HR BOX! 🎉 Your onboarding process has started.', time: '09:00' },
        { type: 'system', text: 'Please complete the following tasks:\n1. Submit your ID document\n2. Fill out tax forms\n3. Complete security training', time: '09:01' },
        { type: 'user', text: 'How do I submit my ID?', time: '09:15' },
        { type: 'system', text: 'You can upload your ID through the HR portal or reply to this message with a photo. 📷', time: '09:15' }
      ],
      color: 'green'
    },
    {
      title: 'Document Reminders',
      messages: [
        { type: 'system', text: 'Reminder: Your contract renewal documents are due in 7 days. ⏰', time: '10:30' },
        { type: 'system', text: 'Please submit:\n• Updated contract\n• Medical certificate\n• Performance review form', time: '10:31' },
        { type: 'user', text: 'I\'ll submit them by Friday', time: '11:45' },
        { type: 'system', text: 'Thank you! We\'ll send you a reminder on Thursday. ✅', time: '11:45' }
      ],
      color: 'blue'
    },
    {
      title: 'Leave Requests',
      messages: [
        { type: 'user', text: 'I need to request leave for Dec 20-25', time: '14:20' },
        { type: 'system', text: 'Your leave request has been received! 📅\n\nDates: Dec 20-25, 2024\nDays: 4 working days\nBalance: 12 days remaining', time: '14:20' },
        { type: 'system', text: 'Status: Pending manager approval\n\nYour manager will be notified shortly.', time: '14:21' },
        { type: 'system', text: '✅ Your leave request has been approved! Enjoy your time off! 🎉', time: '15:30' }
      ],
      color: 'purple'
    },
    {
      title: 'Contract Renewal Alerts',
      messages: [
        { type: 'system', text: '⚠️ Alert: Your employment contract expires in 14 days.', time: '08:00' },
        { type: 'system', text: 'Action required:\n• Review renewal terms\n• Sign digital contract\n• Submit by Dec 15, 2024', time: '08:01' },
        { type: 'user', text: 'I\'ve reviewed and signed the contract', time: '16:30' },
        { type: 'system', text: 'Perfect! Your contract renewal is being processed. You\'ll receive confirmation within 2 business days. ✅', time: '16:30' }
      ],
      color: 'orange'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-green-50 to-emerald-50">
      {/* Header */}
      <nav className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Link to="/" className="flex items-center space-x-2 mr-8 text-gray-600 hover:text-green-600 transition">
              <ArrowLeft className="h-5 w-5" />
              <span>Back</span>
            </Link>
            <div className="flex items-center space-x-2">
              <MessageCircle className="h-8 w-8 text-green-600" />
              <span className="text-xl font-bold text-gray-900">WhatsApp Automation</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            WhatsApp Automation for HR
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Seamless employee communication through automated WhatsApp messages for onboarding, reminders, and notifications.
          </p>
        </div>

        {/* Message Flows */}
        <div className="space-y-8">
          {messageFlows.map((flow, index) => {
            const colorClasses = {
              green: 'from-green-500 to-green-600',
              blue: 'from-blue-500 to-blue-600',
              purple: 'from-purple-500 to-purple-600',
              orange: 'from-orange-500 to-orange-600'
            }
            return (
            <div key={index} className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className={`bg-gradient-to-r ${colorClasses[flow.color]} px-6 py-4`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                      <Phone className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-white font-semibold text-lg">{flow.title}</h2>
                      <p className="text-white/70 text-sm">Automated flow</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 text-white/80">
                    <CheckCircle className="h-5 w-5" />
                    <span className="text-sm">Active</span>
                  </div>
                </div>
              </div>

              {/* WhatsApp Messages */}
              <div className="p-6 bg-gradient-to-br from-gray-50 to-gray-100">
                <div className="max-w-md mx-auto space-y-4">
                  {flow.messages.map((message, msgIndex) => (
                    <div
                      key={msgIndex}
                      className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-xs rounded-2xl px-4 py-2 shadow-md ${
                          message.type === 'user'
                            ? 'bg-green-500 text-white'
                            : 'bg-white text-gray-800'
                        }`}
                      >
                        <p className="text-sm whitespace-pre-line">{message.text}</p>
                        <div className={`flex items-center justify-end mt-1 space-x-1 ${
                          message.type === 'user' ? 'text-green-100' : 'text-gray-500'
                        }`}>
                          <span className="text-xs">{message.time}</span>
                          {message.type === 'user' && (
                            <CheckCircle className="h-3 w-3" />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            )
          })}
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <Clock className="h-8 w-8 text-green-600 mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">24/7 Availability</h3>
            <p className="text-sm text-gray-600">Employees can interact with HR systems anytime, anywhere through WhatsApp.</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <CheckCircle className="h-8 w-8 text-blue-600 mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Automated Responses</h3>
            <p className="text-sm text-gray-600">Instant automated replies for common HR queries and requests.</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <MessageCircle className="h-8 w-8 text-purple-600 mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Two-Way Communication</h3>
            <p className="text-sm text-gray-600">Employees can reply, ask questions, and submit documents directly through WhatsApp.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WhatsAppAutomation

