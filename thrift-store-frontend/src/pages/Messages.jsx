import React, { useState } from 'react'

const Messages = () => {
  const [activeTab, setActiveTab] = useState('inbox')
  
  const messages = [
    { id: 1, user: 'Alice Seller', subject: 'Question about shipping fees', preview: 'Hi, I noticed the shipping fee calculation seems off for...', time: '10 mins ago', status: 'unread', avatar: '👩' },
    { id: 2, user: 'John Buyer', subject: 'Order #1234 not received', preview: 'It has been 3 days since I placed the order and...', time: '2 hours ago', status: 'read', avatar: '👨' },
    { id: 3, user: 'New User', subject: 'Registration issue', preview: 'I am trying to register as a seller but...', time: '1 day ago', status: 'read', avatar: '👤' },
  ]

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Messages</h1>
        <p className="text-slate-500">Support inquiries and system notifications</p>
      </div>

      <div className="flex-1 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex">
        {/* Sidebar List */}
        <div className="w-1/3 border-r border-slate-100 flex flex-col">
          <div className="p-4 border-b border-slate-100">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search messages..." 
                className="w-full pl-9 pr-4 py-2 bg-slate-50 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {messages.map((msg) => (
              <div key={msg.id} className={`p-4 border-b border-slate-50 hover:bg-slate-50 cursor-pointer transition-colors ${msg.status === 'unread' ? 'bg-blue-50/50' : ''}`}>
                <div className="flex justify-between items-start mb-1">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{msg.avatar}</span>
                    <span className={`font-medium text-sm ${msg.status === 'unread' ? 'text-slate-900' : 'text-slate-600'}`}>{msg.user}</span>
                  </div>
                  <span className="text-xs text-slate-400">{msg.time}</span>
                </div>
                <p className={`text-sm mb-1 ${msg.status === 'unread' ? 'font-semibold text-slate-800' : 'text-slate-700'}`}>{msg.subject}</p>
                <p className="text-xs text-slate-500 truncate">{msg.preview}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Message Content */}
        <div className="flex-1 flex flex-col bg-slate-50/30">
          <div className="p-6 border-b border-slate-100 bg-white flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-xl">👩</div>
              <div>
                <h3 className="font-bold text-slate-800">Alice Seller</h3>
                <p className="text-xs text-slate-500">alice@example.com</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-500">⭐</button>
              <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-500">🗑️</button>
            </div>
          </div>

          <div className="flex-1 p-8 overflow-y-auto">
            <h2 className="text-xl font-bold text-slate-800 mb-4">Question about shipping fees</h2>
            <div className="prose prose-slate max-w-none text-slate-600">
              <p>Hi Admin,</p>
              <p>I noticed the shipping fee calculation seems off for orders going to the Western Province. It seems to be charging the standard rate instead of the distance-based rate we discussed.</p>
              <p>Could you please check the settings?</p>
              <p>Thanks,<br/>Alice</p>
            </div>
          </div>

          <div className="p-4 bg-white border-t border-slate-100">
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="Type your reply..." 
                className="flex-1 px-4 py-3 bg-slate-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-colors">
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Messages
