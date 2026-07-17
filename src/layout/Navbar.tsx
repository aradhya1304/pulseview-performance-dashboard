import { Bell, Search, Moon } from "lucide-react";

export default function Navbar() {
  return (
    <header className="h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-8">
      <div className="relative w-80">
        <Search
          className="absolute left-3 top-3 text-slate-400"
          size={18}
        />

        <input
          type="text"
          placeholder="Search..."
          className="w-full rounded-lg bg-slate-800 py-2 pl-10 pr-4 text-white outline-none"
        />
      </div>

      <div className="flex items-center gap-5">
        <Bell className="text-slate-300 cursor-pointer" />
        <Moon className="text-slate-300 cursor-pointer" />

        <div className="h-10 w-10 rounded-full bg-purple-600 flex items-center justify-center text-white font-semibold">
          A
        </div>
      </div>
    </header>
  );
}