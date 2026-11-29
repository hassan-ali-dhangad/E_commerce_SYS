
import {
  Bell,
  ChevronDown,
  Menu,
} from "lucide-react";

const Topbar = ({ onMenuClick }) => {
  return (
    <header className="sticky top-0 z-40 flex h-[76px] shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">

      {/* Mobile Menu */}
      <button
        type="button"
        onClick={onMenuClick}
        className="text-slate-600 transition hover:text-slate-900 lg:hidden"
      >
        <Menu size={22} />
      </button>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Right */}
      <div className="flex items-center gap-4">

        {/* Notifications */}
        <button
          type="button"
          className="relative text-slate-500 transition hover:text-slate-900"
        >
          <Bell size={20} />

          <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-red-500" />
        </button>

        {/* Divider */}
        <div className="hidden h-7 w-px bg-slate-200 sm:block" />

        {/* Admin Profile */}
        <button
          type="button"
          className="flex items-center gap-2"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
            H
          </div>

          <div className="hidden text-left sm:block">
            <p className="text-xs font-semibold text-slate-900">
              Hassan Ali
            </p>

            <p className="text-[10px] text-slate-400">
              Admin
            </p>
          </div>

          <ChevronDown
            size={16}
            className="hidden text-slate-400 sm:block"
          />
        </button>
      </div>
    </header>
  );
};

export default Topbar;
