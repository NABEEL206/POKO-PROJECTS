import { Mail, Phone, MapPin } from "lucide-react"

const Footer = () => {
  return (
    <footer className="bg-[#0B1120] text-gray-300 px-8 py-12">
      {/* Top Section */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Brand Info */}
        <div>
          <div className="flex items-center space-x-2">
            <img
              src="src/assets/Component 1.png"
              alt="Logo"
              className="h-6"
            />
            <span className="text-xl font-semibold text-white">EduPlatform</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            Empowering students with quality education through comprehensive online
            tuition and coaching programs.
          </p>
          {/* Social Icons */}
          <div className="flex space-x-4 mt-4">
            <a href="#"><i className="fab fa-facebook text-lg hover:text-blue-500"></i></a>
            <a href="#"><i className="fab fa-twitter text-lg hover:text-blue-400"></i></a>
            <a href="#"><i className="fab fa-instagram text-lg hover:text-pink-500"></i></a>
            <a href="#"><i className="fab fa-youtube text-lg hover:text-red-500"></i></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-blue-400">School Tuition</a></li>
            <li><a href="#" className="hover:text-blue-400">College Tuition</a></li>
            <li><a href="#" className="hover:text-blue-400">Entrance Coaching</a></li>
            <li><a href="#" className="hover:text-blue-400">Government Exams</a></li>
            <li><a href="#" className="hover:text-blue-400">UPSC Coaching</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-white font-semibold mb-4">Support</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-blue-400">Help Center</a></li>
            <li><a href="#" className="hover:text-blue-400">FAQ</a></li>
            <li><a href="#" className="hover:text-blue-400">Contact Us</a></li>
            <li><a href="#" className="hover:text-blue-400">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-blue-400">Terms of Service</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact Info</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center space-x-3">
              <Mail size={18} /> <span>support@eduplatform.com</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone size={18} /> <span>+91 0000000000</span>
            </li>
            <li className="flex items-center space-x-3">
              <MapPin size={18} /> <span>Mumbai, Maharashtra, India</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-6xl mx-auto mt-8 border-t border-gray-700"></div>

      {/* Bottom Text */}
      <div className="max-w-6xl mx-auto text-center text-xs text-gray-500 mt-4">
        © 2024 EduPlatform. All rights reserved. | Designed for Excellence in Education
      </div>
    </footer>
  )
}

export default Footer
