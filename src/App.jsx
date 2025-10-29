import { useState, useEffect } from 'react'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList'
import { Wallet } from 'lucide-react'

function App() {
  const [expenses, setExpenses] = useState([])
  const [view, setView] = useState('dashboard') // 'dashboard' or 'expenses'
  const [editingExpense, setEditingExpense] = useState(null)

  // Load expenses from localStorage on mount
  useEffect(() => {
    const savedExpenses = localStorage.getItem('expenses')
    if (savedExpenses) {
      setExpenses(JSON.parse(savedExpenses))
    }
  }, [])

  // Save expenses to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses))
  }, [expenses])

  const addExpense = (expense) => {
    const newExpense = {
      ...expense,
      id: Date.now().toString(),
      date: new Date().toISOString(),
    }
    setExpenses([newExpense, ...expenses])
  }

  const updateExpense = (id, updatedExpense) => {
    setExpenses(expenses.map(exp => 
      exp.id === id ? { ...updatedExpense, id, date: exp.date } : exp
    ))
    setEditingExpense(null)
  }

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(exp => exp.id !== id))
  }

  const handleEdit = (expense) => {
    setEditingExpense(expense)
    setView('expenses')
  }

  return (
    <div className="min-h-screen pb-8">
      <Header view={view} setView={setView} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {expenses.length === 0 && view === 'dashboard' ? (
          <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
            <div className="bg-white rounded-full p-8 shadow-lg mb-6">
              <Wallet className="w-16 h-16 text-primary-500" />
            </div>
            <h2 className="text-3xl font-bold text-slate-800 mb-3">
              Welcome to Your Expense Tracker
            </h2>
            <p className="text-slate-600 text-lg mb-8 text-center max-w-md">
              Start managing your finances by adding your first expense
            </p>
            <button
              onClick={() => setView('expenses')}
              className="btn-primary"
            >
              Add Your First Expense
            </button>
          </div>
        ) : (
          <div className="animate-fade-in">
            {view === 'dashboard' ? (
              <Dashboard expenses={expenses} onEdit={handleEdit} onDelete={deleteExpense} />
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="animate-slide-up">
                  <ExpenseForm 
                    onAddExpense={addExpense}
                    onUpdateExpense={updateExpense}
                    editingExpense={editingExpense}
                    onCancelEdit={() => setEditingExpense(null)}
                  />
                </div>
                <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
                  <ExpenseList 
                    expenses={expenses}
                    onEdit={handleEdit}
                    onDelete={deleteExpense}
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}

export default App
