import React from 'react'
import { NavLink } from 'react-router-dom'

const Sidebar = ({ items }) => {
  return (
    <div className="w-72 bg-slate-900 text-white flex flex-col shadow-2xl z-20">
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg">
            <span className="text-xl">🛍️</span>
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Thrift Store</h2>
            <p className="text-xs text-slate-400 uppercase tracking-wider">Admin Panel</p>
          </div>
        </div>
      </div>
      
      <nav className="flex-1 overflow-y-auto py-6 px-4">
        <ul className="space-y-2">
          {items.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center px-4 py-3 rounded-xl transition-all duration-200 group ${
                    isActive 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20 translate-x-1' 
                      : 'text-slate-400 hover:bg-slate-800 hover:text-white hover:translate-x-1'
                  }`
                }
              >
                <span className={`mr-3 text-xl transition-transform group-hover:scale-110 ${({ isActive }) => isActive ? 'text-white' : 'text-slate-500 group-hover:text-white'}`}>
                  {item.icon}
                </span>
                <span className="font-medium">{item.label}</span>
                {item.label === 'Orders' && (
                  <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    New
                  </span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-800/50 rounded-xl p-4">
          <p className="text-xs text-slate-400 mb-2">Storage Used</p>
          <div className="w-full bg-slate-700 rounded-full h-2 mb-2">
            <div className="bg-blue-500 h-2 rounded-full" style={{ width: '75%' }}></div>
          </div>
          <p className="text-xs text-slate-500">75% of 1GB used</p>
        </div>
      </div>
    </div>
  )
}

export default Sidebar