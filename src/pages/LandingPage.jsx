import { Link } from 'react-router-dom'
import { Bot, MessageCircle, Bell, UserPlus, BarChart3, ArrowRight, Sparkles } from 'lucide-react'

function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">HR BOX</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <Link to="/dashboard" className="text-gray-600 hover:text-blue-600 transition">Dashboard</Link>
              <Link to="/ai-assistant" className="text-gray-600 hover:text-blue-600 transition">AI Assistant</Link>
              <Link to="/whatsapp" className="text-gray-600 hover:text-blue-600 transition">WhatsApp</Link>
              <Link to="/alerts" className="text-gray-600 hover:text-blue-600 transition">Alerts</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              AI Automation Layer for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">HR BOX</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto">
              AI + WhatsApp + Smart Alerts for HR Digital Transformation
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/dashboard"
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 flex items-center gap-2"
              >
                Explore Dashboard
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/ai-assistant"
                className="px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 border-2 border-blue-600"
              >
                Try AI Assistant
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* AI HR Assistant */}
          <Link to="/ai-assistant" className="group">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 h-full">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Bot className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">AI HR Assistant</h3>
              <p className="text-gray-600 mb-4">
                Intelligent chatbot that answers HR questions, handles leave requests, and guides employees through onboarding.
              </p>
              <div className="flex items-center text-blue-600 font-semibold group-hover:gap-2 transition-all">
                Learn more
                <ArrowRight className="h-5 w-5 ml-2" />
              </div>
            </div>
          </Link>

          {/* WhatsApp Automation */}
          <Link to="/whatsapp" className="group">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 h-full">
              <div className="bg-gradient-to-br from-green-500 to-green-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <MessageCircle className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">WhatsApp Automation</h3>
              <p className="text-gray-600 mb-4">
                Automated messaging for onboarding, document reminders, leave requests, and contract renewal alerts.
              </p>
              <div className="flex items-center text-green-600 font-semibold group-hover:gap-2 transition-all">
                Learn more
                <ArrowRight className="h-5 w-5 ml-2" />
              </div>
            </div>
          </Link>

          {/* Smart HR Alerts */}
          <Link to="/alerts" className="group">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 h-full">
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Bell className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Smart HR Alerts</h3>
              <p className="text-gray-600 mb-4">
                Proactive notifications for contract expirations, probation periods, attendance issues, and missing documents.
              </p>
              <div className="flex items-center text-orange-600 font-semibold group-hover:gap-2 transition-all">
                Learn more
                <ArrowRight className="h-5 w-5 ml-2" />
              </div>
            </div>
          </Link>

          {/* Employee Onboarding */}
          <div className="group">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 h-full">
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <UserPlus className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Employee Onboarding Automation</h3>
              <p className="text-gray-600 mb-4">
                Streamlined onboarding process with automated workflows, document collection, and task assignments.
              </p>
              <div className="flex items-center text-purple-600 font-semibold">
                Available Now
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 py-20 mt-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">
            Transform Your HR Operations Today
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Experience the future of HR automation with AI-powered insights and seamless integrations.
          </p>
          <Link
            to="/dashboard"
            className="inline-flex items-center px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
          >
            View HR Dashboard
            <ArrowRight className="h-5 w-5 ml-2" />
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2024 HR BOX. Premium HR Automation Platform.</p>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage

