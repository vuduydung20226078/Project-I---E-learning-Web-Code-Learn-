import { Home, BookOpen, Users, Info, Mail } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white shadow-md flex flex-col items-center py-6">
      <img
        src="/avatar.png"
        alt="profile"
        className="w-16 h-16 rounded-full mb-2"
      />
      <h2 className="font-semibold">shaikh anas</h2>
      <p className="text-gray-500 text-sm mb-3">student</p>
      <button className="bg-purple-600 text-white px-4 py-1 rounded-lg mb-6">
        View Profile
      </button>

      <nav className="w-full px-6 space-y-3">
        <a href="#" className="flex items-center space-x-3 text-gray-700 hover:text-purple-600">
          <Home size={18} /> <span>Home</span>
        </a>
        <a href="#" className="flex items-center space-x-3 text-gray-700 hover:text-purple-600">
          <Info size={18} /> <span>About</span>
        </a>
        <a href="#" className="flex items-center space-x-3 text-gray-700 hover:text-purple-600">
          <BookOpen size={18} /> <span>Courses</span>
        </a>
        <a href="#" className="flex items-center space-x-3 text-gray-700 hover:text-purple-600">
          <Users size={18} /> <span>Teachers</span>
        </a>
        <a href="#" className="flex items-center space-x-3 text-gray-700 hover:text-purple-600">
          <Mail size={18} /> <span>Contact Us</span>
        </a>
      </nav>
    </aside>
  );
}
