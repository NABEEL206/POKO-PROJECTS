import { useState } from "react"
import { ChevronDown, Menu, X } from "lucide-react"

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="flex items-center justify-between px-8 py-4 bg-white shadow-sm">
      {/* Left: Logo */}
      <div className="flex items-center space-x-2">
        <img
          src="src/assets/Component 1.png"
          alt="Logo"
          className="h-6"
        />
        <span className="text-xl font-semibold text-gray-900">EduPlatform</span>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-700">
        <a href="#" className="hover:text-blue-600 transition">Home</a>

        {/* Courses with dropdown icon */}
        <div className="flex items-center space-x-1 cursor-pointer hover:text-blue-600 transition">
          <span>Courses</span>
          <ChevronDown size={16} />
        </div>

        <a href="#" className="hover:text-blue-600 transition">My Learning</a>
        <a href="#" className="text-blue-600 font-medium">Test Practice</a>
        <a href="#" className="hover:text-blue-600 transition">About Us</a>
      </nav>

      {/* Right: Profile Image (hidden on mobile) */}
      <div className="hidden md:block">
        <img
          src="https://i.pravatar.cc/40"
          alt="Profile"
          className="h-9 w-9 rounded-full border border-gray-300 object-cover"
        />
      </div>

      {/* Hamburger Menu (Mobile) */}
      <button
        className="md:hidden focus:outline-none"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-md flex flex-col space-y-4 py-4 px-6 text-gray-700 font-medium md:hidden z-50">
          <a href="#" className="hover:text-blue-600 transition">Home</a>

          <div className="flex items-center space-x-1 cursor-pointer hover:text-blue-600 transition">
            <span>Courses</span>
            <ChevronDown size={16} />
          </div>

          <a href="#" className="hover:text-blue-600 transition">My Learning</a>
          <a href="#" className="text-blue-600 font-medium">Test Practice</a>
          <a href="#" className="hover:text-blue-600 transition">About Us</a>

          {/* Profile Image in Mobile Menu */}
          <div className="pt-4 border-t">
            <img
              src="https://i.pravatar.cc/40"
              alt="Profile"
              className="h-9 w-9 rounded-full border border-gray-300 object-cover"
            />
          </div>
        </div>
      )}
    </header>
  )
}

export default Header
