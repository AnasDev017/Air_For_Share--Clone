import React from 'react'

function HeaderComp() {
  return (
    <header className="flex justify-between items-center px-8 py-4 bg-white shadow-sm">
    <div className="flex items-center space-x-2 text-2xl font-bold text-indigo-600">
      <span className="font-mono">Instant-Sharing</span>
      {/* <span className="text-gray-800">Sharing</span> */}
    </div>
    <nav className="hidden md:flex space-x-6 text-gray-600 text-sm">
      <a href="#" className="hover:text-indigo-600">
        How it works
      </a>
      <a href="#" className="hover:text-indigo-600">
        Download
      </a>
      <a href="#" className="hover:text-indigo-600">
        Upgrade
      </a>
      <a href="#" className="hover:text-indigo-600">
        Feedback
      </a>
      <a href="#" className="text-indigo-600 font-semibold">
        Login / Register
      </a>
    </nav>
  </header>
  )
}

export default HeaderComp