import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Bot, Send, ArrowLeft, Calendar, FileText, Upload, Sparkles } from 'lucide-react'

function AIAssistant() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: 'Hello! I\'m your AI HR Assistant. How can I help you today?',
      timestamp: '10:30 AM'
    },
    {
      id: 2,
      type: 'user',
      text: 'How many leave days do I have remaining?',
      timestamp: '10:31 AM'
    },
    {
      id: 3,
      type: 'bot',
      text: 'You have 12 leave days remaining for this year. Would you like to request time off?',
      timestamp: '10:31 AM'
    }
  ])
  const [inputText, setInputText] = useState('')

  const quickActions = [
    { icon: Calendar, label: 'Ask About Leave', color: 'blue', classes: 'border-blue-200 text-blue-600 hover:bg-blue-50 hover:border-blue-300' },
    { icon: FileText, label: 'View Onboarding', color: 'green', classes: 'border-green-200 text-green-600 hover:bg-green-50 hover:border-green-300' },
    { icon: Upload, label: 'Upload Document', color: 'purple', classes: 'border-purple-200 text-purple-600 hover:bg-purple-50 hover:border-purple-300' }
  ]

  const handleSend = (e) => {
    e.preventDefault()
    if (!inputText.trim()) return

    const newUserMessage = {
      id: messages.length + 1,
      type: 'user',
      text: inputText,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    }

    const botResponses = {
      'leave': 'You have 12 leave days remaining. Your leave balance resets on January 1st. Would you like to submit a leave request?',
      'onboarding': 'Your onboarding is 75% complete. Remaining tasks: Submit tax forms, Complete security training, Schedule orientation meeting.',
      'document': 'To upload a document, click the "Upload Document" button below or drag and drop your file here. Supported formats: PDF, DOC, DOCX, JPG, PNG.',
      'default': 'I understand your question. Let me help you with that. For leave requests, onboarding status, or document uploads, please use the quick action buttons below.'
    }

    let botResponse = botResponses.default
    const lowerText = inputText.toLowerCase()
    if (lowerText.includes('leave')) botResponse = botResponses.leave
    else if (lowerText.includes('onboarding')) botResponse = botResponses.onboarding
    else if (lowerText.includes('document') || lowerText.includes('upload')) botResponse = botResponses.document

    const newBotMessage = {
      id: messages.length + 2,
      type: 'bot',
      text: botResponse,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    }

    setMessages([...messages, newUserMessage, newBotMessage])
    setInputText('')
  }

  const handleQuickAction = (action) => {
    const actionMessages = {
      'Ask About Leave': 'How many leave days do I have remaining?',
      'View Onboarding': 'What is my onboarding status?',
      'Upload Document': 'How do I upload a document?'
    }
    setInputText(actionMessages[action])
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <nav className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Link to="/" className="flex items-center space-x-2 mr-8 text-gray-600 hover:text-blue-600 transition">
              <ArrowLeft className="h-5 w-5" />
              <span>Back</span>
            </Link>
            <div className="flex items-center space-x-2">
              <Sparkles className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">AI HR Assistant</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4">
            <div className="flex items-center space-x-3">
              <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                <Bot className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-white font-semibold text-lg">AI HR Assistant</h2>
                <p className="text-blue-100 text-sm">Online • Ready to help</p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <p className="text-sm text-gray-600 mb-3 font-medium">Quick Actions:</p>
            <div className="flex flex-wrap gap-3">
              {quickActions.map((action, index) => {
                const Icon = action.icon
                return (
                  <button
                    key={index}
                    onClick={() => handleQuickAction(action.label)}
                    className={`flex items-center space-x-2 px-4 py-2 bg-white rounded-lg border-2 ${action.classes} transition-all shadow-sm`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="text-sm font-medium">{action.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Messages */}
          <div className="h-96 overflow-y-auto p-6 space-y-4 bg-gray-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md rounded-2xl px-4 py-3 ${
                    message.type === 'user'
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white'
                      : 'bg-white text-gray-800 shadow-md'
                  }`}
                >
                  {message.type === 'bot' && (
                    <div className="flex items-center space-x-2 mb-2">
                      <Bot className="h-4 w-4 text-blue-600" />
                      <span className="text-xs font-semibold text-blue-600">AI Assistant</span>
                    </div>
                  )}
                  <p className="text-sm leading-relaxed">{message.text}</p>
                  <p className={`text-xs mt-2 ${message.type === 'user' ? 'text-blue-100' : 'text-gray-500'}`}>
                    {message.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="px-6 py-4 bg-white border-t border-gray-200">
            <form onSubmit={handleSend} className="flex items-center space-x-4">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-3 rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                <Send className="h-5 w-5" />
              </button>
            </form>
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <Calendar className="h-8 w-8 text-blue-600 mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Leave Management</h3>
            <p className="text-sm text-gray-600">Check balances, request time off, and view leave history.</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <FileText className="h-8 w-8 text-green-600 mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Onboarding Support</h3>
            <p className="text-sm text-gray-600">Get help with onboarding tasks and document requirements.</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <Upload className="h-8 w-8 text-purple-600 mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Document Upload</h3>
            <p className="text-sm text-gray-600">Upload and manage your HR documents securely.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AIAssistant

