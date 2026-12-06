
import { Search, Bell, Menu, ChevronDown } from "lucide-react";

function Header({ setIsOpen }) {
  return (
    <header className="h-20 bg-white border-b border-slate-200 px-5 sm:px-8 flex items-center justify-between sticky top-0 z-30">

      <div className="flex items-center gap-4">
        <button
          onClick={() => setIsOpen(true)}
          className="lg:hidden text-slate-600"
        >
          <Menu size={24} />
        </button>

        <div>
          <h1 className="text-lg sm:text-xl font-bold text-slate-900">
            Dashboard
          </h1>
          <p className="hidden sm:block text-sm text-slate-500">
            Welcome back! Here's your overview.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4 sm:gap-6">
        <div className="hidden md:flex items-center bg-slate-100 rounded-xl px-4 py-2.5">
          <Search size={18} className="text-slate-400" />
          <input
            type="text"
            placeholder="Search anything..."
            className="bg-transparent outline-none pl-3 text-sm w-40"
          />
        </div>

        <button className="relative text-slate-500 hover:text-indigo-600">
          <Bell size={21} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
            A
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">
              Admin
            </p>
            <p className="text-xs text-slate-500">Administrator</p>
          </div>

          <ChevronDown size={16} className="hidden sm:block text-slate-400" />
        </div>
      </div>
    </header>
  );
}

export default Header;
