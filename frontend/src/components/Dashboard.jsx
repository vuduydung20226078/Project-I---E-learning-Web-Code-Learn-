import { useState } from "react";
import {
  Home,
  Info,
  BookOpen,
  Users,
  Mail,
} from "lucide-react";

export default function Dashboard() {
  const [user] = useState({ name: "shaikh anas", role: "student" });

  return (
    <div className="flex min-h-screen bg-gray-100 text-gray-800">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-4 flex flex-col justify-between">
        <div>
          <div className="flex flex-col items-center mb-6">
            <img
              src="https://i.pravatar.cc/100"
              alt="avatar"
              className="w-20 h-20 rounded-full mb-2"
            />
            <h2 className="font-semibold text-lg">{user.name}</h2>
            <p className="text-sm text-gray-500">{user.role}</p>
            <button className="bg-purple-600 text-white px-4 py-1 rounded mt-2 hover:bg-purple-700">
              View Profile
            </button>
          </div>

          <nav className="flex flex-col space-y-3">
            <NavItem icon={<Home size={18} />} label="Home" />
            <NavItem icon={<Info size={18} />} label="About" />
            <NavItem icon={<BookOpen size={18} />} label="Courses" />
            <NavItem icon={<Users size={18} />} label="Teachers" />
            <NavItem icon={<Mail size={18} />} label="Contact Us" />
          </nav>
        </div>

        <footer className="text-xs text-center text-gray-400 mt-6">
          © 2025 CodeLearn. All rights reserved.
        </footer>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6">
        {/* Top bar */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-purple-700">CodeLearn</h1>
          <div className="flex items-center space-x-2">
            <input
              type="text"
              placeholder="Search courses..."
              className="border rounded px-3 py-1 text-sm focus:outline-purple-600"
            />
            <button className="bg-purple-600 text-white px-3 py-1 rounded hover:bg-purple-700">
              Search
            </button>
          </div>
        </div>

        {/* Quick options */}
        <section className="grid grid-cols-4 gap-4 mb-6">
          <QuickCard title="Likes & Comments">
            <p>Total Likes: <b>25</b></p>
            <p>Total Comments: <b>12</b></p>
            <p>Saved Playlists: <b>4</b></p>
            <button className="bg-purple-600 text-white px-3 py-1 mt-2 rounded text-sm">View</button>
          </QuickCard>

          <QuickCard title="Top Categories">
            <CategoryList items={["Development", "Business", "Design", "Marketing", "Music", "Software"]} />
          </QuickCard>

          <QuickCard title="Popular Topics">
            <CategoryList items={["HTML", "CSS", "JavaScript", "React", "PHP", "Bootstrap"]} />
          </QuickCard>

          <QuickCard title="Become a Tutor">
            <p className="text-sm mb-2">Share your knowledge and earn!</p>
            <button className="bg-purple-600 text-white px-3 py-1 rounded text-sm">Get Started</button>
          </QuickCard>
        </section>

        {/* Courses */}
        <h2 className="text-lg font-semibold mb-3">Our Courses</h2>
        <div className="grid grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <CourseCard
              key={i}
              title={`Intro to Programming ${i}`}
              instructor="John Deo"
              date="21-10-2025"
            />
          ))}
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label }) {
  return (
    <button className="flex items-center space-x-2 text-gray-700 hover:text-purple-600">
      {icon}
      <span>{label}</span>
    </button>
  );
}

function QuickCard({ title, children }) {
  return (
    <div className="bg-white rounded-xl shadow p-4 border border-gray-100">
      <h3 className="font-semibold mb-2 text-purple-700">{title}</h3>
      {children}
    </div>
  );
}

function CategoryList({ items }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full hover:bg-purple-100 hover:text-purple-700 cursor-pointer"
        >
          {item}
        </span>
      ))}
    </div>
  );
}

function CourseCard({ title, instructor, date }) {
  return (
    <div className="bg-white rounded-xl shadow p-4 border border-gray-100">
      <div className="flex items-center space-x-3 mb-2">
        <img src="https://i.pravatar.cc/40" alt="avatar" className="w-10 h-10 rounded-full" />
        <div>
          <p className="font-semibold text-gray-800">{instructor}</p>
          <p className="text-xs text-gray-500">{date}</p>
        </div>
      </div>
      <h4 className="text-sm font-medium">{title}</h4>
    </div>
  );
}
