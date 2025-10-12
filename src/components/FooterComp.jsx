import React from 'react'

function FooterComp() {
  return (
    <footer className="text-center text-gray-400 text-sm py-4 border-t mt-6">
    <p>© 2011–2025 AirForShare.com</p>
    <p>
      Made in{" "}
      <a href="#" className="text-indigo-500 hover:underline">
        BirdsCorp.com
      </a>{" "}
      with <span className="text-red-500">❤</span>
    </p>
    <div className="flex justify-center space-x-4 mt-2 text-gray-500 text-xl">
      <i className="fab fa-facebook"></i>
      <i className="fab fa-twitter"></i>
    </div>
  </footer>
  )
}

export default FooterComp