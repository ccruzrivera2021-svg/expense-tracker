import { Pencil, Trash2, Calendar } from 'lucide-react'
import { CATEGORIES } from './ExpenseForm'

function ExpenseList({ expenses, onEdit, onDelete }) {
  const getCategoryIcon = (categoryName) => {
    const category = CATEGORIES.find(cat => cat.name === categoryName)
    if (!category) return null
    const Icon = category.icon
    return <Icon className="w-4 h-4" />
  }

  const getCategoryColor = (categoryName) => {
    const category = CATEGORIES.find(cat => cat.name === categoryName)
    return category ? category.color : 'bg-slate-100 text-slate-600'
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    })
  }

  if (expenses.length === 0) {
    return (
      <div className="card text-center py-12">
        <div className="text-slate-400 mb-3">
          <Calendar className="w-12 h-12 mx-auto" />
        </div>
        <h3 className="text-lg font-semibold text-slate-700 mb-2">No expenses yet</h3>
        <p className="text-slate-500">Add your first expense to get started</p>
      </div>
    )
  }

  return (
    <div className="card">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Recent Expenses</h2>
      
      <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
        {expenses.map((expense, index) => (
          <div
            key={expense.id}
            className="bg-slate-50 rounded-xl p-4 hover:bg-slate-100 transition-all duration-200 animate-scale-in"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <div className={`p-2 rounded-lg ${getCategoryColor(expense.category)} flex-shrink-0`}>
                  {getCategoryIcon(expense.category)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-slate-800 truncate">
                    {expense.description}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="category-badge text-xs bg-white">
                      {expense.category}
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {formatDate(expense.date)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 flex-shrink-0">
                <span className="text-lg font-bold text-slate-800">
                  ${expense.amount.toFixed(2)}
                </span>
                
                <div className="flex gap-1">
                  <button
                    onClick={() => onEdit(expense)}
                    className="p-2 hover:bg-primary-100 text-primary-600 rounded-lg transition-colors"
                    title="Edit expense"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDelete(expense.id)}
                    className="p-2 hover:bg-red-100 text-red-600 rounded-lg transition-colors"
                    title="Delete expense"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ExpenseList
