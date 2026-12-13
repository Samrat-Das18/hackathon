import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Satellite, BarChart3, Lightbulb, Sprout, X } from 'lucide-react';

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/analysis', label: 'Satellite Analysis', icon: Satellite },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/recommendations', label: 'Recommendations', icon: Lightbulb },
];

export default function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/50 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-emerald-950 text-emerald-50 transition-transform duration-200 lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20 ring-1 ring-emerald-400/30">
              <Sprout className="h-5 w-5 text-emerald-300" />
            </span>
            <div>
              <p className="text-base font-bold tracking-tight">AgriVision</p>
              <p className="text-[11px] text-emerald-300/80">Satellite Crop Monitoring</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-emerald-300 hover:bg-emerald-900 lg:hidden"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-2 flex-1 space-y-1 px-3">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-emerald-500/20 text-white ring-1 ring-emerald-400/30'
                    : 'text-emerald-200/80 hover:bg-emerald-900/60 hover:text-white'
                }`
              }
            >
              <Icon className="h-[18px] w-[18px]" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="mx-3 mb-4 rounded-xl bg-emerald-900/60 p-3.5 ring-1 ring-emerald-800">
          <p className="text-xs font-semibold text-emerald-200">Demo mode</p>
          <p className="mt-1 text-[11px] leading-relaxed text-emerald-300/70">
            All values shown are sample data until the ML backend is connected.
          </p>
        </div>

        <div className="border-t border-emerald-900 px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/20 text-sm font-bold text-emerald-200 ring-1 ring-emerald-400/30">
              RK
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">Ravi Kumar</p>
              <p className="truncate text-[11px] text-emerald-300/70">Farm Manager</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
