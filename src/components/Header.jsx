import { Wallet, LayoutDashboard, Receipt } from 'lucide-react'

function Header({ view, setView }) {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50 animate-slide-down">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-primary-500 to-primary-700 p-3 rounded-xl shadow-lg">
              <Wallet className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800">ExpenseTracker</h1>
              <p className="text-xs text-slate-500">Manage your finances smartly</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex gap-2">
            <button
              onClick={() => setView('dashboard')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all duration-200 ${
                view === 'dashboard'
                  ? 'bg-primary-100 text-primary-700 shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <LayoutDashboard className="w-5 h-5" />
              <span className="hidden sm:inline">Dashboard</span>
            </button>
            <button
              onClick={() => setView('expenses')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all duration-200 ${
                view === 'expenses'
                  ? 'bg-primary-100 text-primary-700 shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Receipt className="w-5 h-5" />
              <span className="hidden sm:inline">Expenses</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header
