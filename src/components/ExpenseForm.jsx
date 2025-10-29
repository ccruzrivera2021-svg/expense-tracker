import { useState, useEffect } from 'react'
import { 
  ShoppingBag, Home, Car, Utensils, Heart, Plane, 
  GraduationCap, Smartphone, Coffee, DollarSign, X 
} from 'lucide-react'

const CATEGORIES = [
  { name: 'Shopping', icon: ShoppingBag, color: 'bg-pink-100 text-pink-600' },
  { name: 'Housing', icon: Home, color: 'bg-blue-100 text-blue-600' },
  { name: 'Transportation', icon: Car, color: 'bg-purple-100 text-purple-600' },
  { name: 'Food & Dining', icon: Utensils, color: 'bg-orange-100 text-orange-600' },
  { name: 'Healthcare', icon: Heart, color: 'bg-red-100 text-red-600' },
  { name: 'Travel', icon: Plane, color: 'bg-cyan-100 text-cyan-600' },
  { name: 'Education', icon: GraduationCap, color: 'bg-indigo-100 text-indigo-600' },
  { name: 'Entertainment', icon: Smartphone, color: 'bg-green-100 text-green-600' },
  { name: 'Coffee & Snacks', icon: Coffee, color: 'bg-amber-100 text-amber-600' },
  { name: 'Other', icon: DollarSign, color: 'bg-slate-100 text-slate-600' },
]

function ExpenseForm({ onAddExpense, onUpdateExpense, editingExpense, onCancelEdit }) {
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: '',
  })

  useEffect(() => {
    if (editingExpense) {
      setFormData({
        description: editingExpense.description,
        amount: editingExpense.amount,
        category: editingExpense.category,
      })
    }
  }, [editingExpense])

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.description || !formData.amount || !formData.category) {
      return
    }

    const expenseData = {
      description: formData.description,
      amount: parseFloat(formData.amount),
      category: formData.category,
    }

    if (editingExpense) {
      onUpdateExpense(editingExpense.id, expenseData)
    } else {
      onAddExpense(expenseData)
    }

    setFormData({ description: '', amount: '', category: '' })
  }

  const handleCancel = () => {
    setFormData({ description: '', amount: '', category: '' })
    onCancelEdit()
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-800">
          {editingExpense ? 'Edit Expense' : 'Add New Expense'}
        </h2>
        {editingExpense && (
          <button
            onClick={handleCancel}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-slate-600" />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Description
          </label>
          <input
            type="text"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="e.g., Grocery shopping"
            className="input-field"
            required
          />
        </div>

        {/* Amount */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Amount ($)
          </label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            placeholder="0.00"
            className="input-field"
            required
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-3">
            Category
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {CATEGORIES.map((category) => {
              const Icon = category.icon
              const isSelected = formData.category === category.name
              return (
                <button
                  key={category.name}
                  type="button"
                  onClick={() => setFormData({ ...formData, category: category.name })}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-200 ${
                    isSelected
                      ? 'border-primary-500 bg-primary-50 shadow-md scale-105'
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className={`p-2 rounded-lg ${category.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-medium text-slate-700 text-center">
                    {category.name}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="btn-primary w-full"
        >
          {editingExpense ? 'Update Expense' : 'Add Expense'}
        </button>
      </form>
    </div>
  )
}

export default ExpenseForm
export { CATEGORIES }
