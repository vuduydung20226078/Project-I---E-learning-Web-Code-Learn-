import { Search, User, Menu } from "lucide-react";

export default function Navbar() {
  return (
    <header className="bg-white shadow flex items-center justify-between px-6 py-3">
      <h1 className="text-lg font-bold text-gray-700">Educa.</h1>

      <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-md">
        <Search className="text-gray-500" size={18} />
        <input
          type="text"
          placeholder="Search courses..."
          className="bg-transparent outline-none text-sm"
        />
      </div>

      <div className="flex items-center space-x-3">
        <button><Menu size={20} /></button>
        <button><User size={20} /></button>
      </div>
    </header>
  );
}
