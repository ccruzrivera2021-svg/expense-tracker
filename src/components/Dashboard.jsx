import { useMemo } from 'react'
import { 
  TrendingDown, DollarSign, Calendar, PieChart as PieChartIcon,
  ArrowUpRight, ArrowDownRight 
} from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'
import { CATEGORIES } from './ExpenseForm'
import ExpenseList from './ExpenseList'

function Dashboard({ expenses, onEdit, onDelete }) {
  const stats = useMemo(() => {
    const total = expenses.reduce((sum, exp) => sum + exp.amount, 0)
    
    // Calculate this month's expenses
    const now = new Date()
    const thisMonth = expenses.filter(exp => {
      const expDate = new Date(exp.date)
      return expDate.getMonth() === now.getMonth() && 
             expDate.getFullYear() === now.getFullYear()
    })
    const thisMonthTotal = thisMonth.reduce((sum, exp) => sum + exp.amount, 0)
    
    // Calculate last month's expenses for comparison
    const lastMonth = expenses.filter(exp => {
      const expDate = new Date(exp.date)
      const lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1)
      return expDate.getMonth() === lastMonthDate.getMonth() && 
             expDate.getFullYear() === lastMonthDate.getFullYear()
    })
    const lastMonthTotal = lastMonth.reduce((sum, exp) => sum + exp.amount, 0)
    
    // Calculate percentage change
    const percentChange = lastMonthTotal > 0 
      ? ((thisMonthTotal - lastMonthTotal) / lastMonthTotal * 100).toFixed(1)
      : 0
    
    // Group by category
    const byCategory = expenses.reduce((acc, exp) => {
      acc[exp.category] = (acc[exp.category] || 0) + exp.amount
      return acc
    }, {})
    
    // Get top category
    const topCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0]
    
    return {
      total,
      thisMonthTotal,
      percentChange,
      count: expenses.length,
      topCategory: topCategory ? topCategory[0] : 'None',
      topCategoryAmount: topCategory ? topCategory[1] : 0,
      byCategory,
    }
  }, [expenses])

  // Prepare data for pie chart
  const pieData = useMemo(() => {
    return Object.entries(stats.byCategory).map(([category, amount]) => ({
      name: category,
      value: amount,
    }))
  }, [stats.byCategory])

  // Prepare data for bar chart (last 7 days)
  const barData = useMemo(() => {
    const last7Days = []
    const now = new Date()
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(now)
      date.setDate(date.getDate() - i)
      const dateStr = date.toISOString().split('T')[0]
      
      const dayExpenses = expenses.filter(exp => 
        exp.date.split('T')[0] === dateStr
      )
      
      const total = dayExpenses.reduce((sum, exp) => sum + exp.amount, 0)
      
      last7Days.push({
        date: date.toLocaleDateString('en-US', { weekday: 'short' }),
        amount: total,
      })
    }
    
    return last7Days
  }, [expenses])

  const COLORS = ['#0ea5e9', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#ef4444', '#06b6d4', '#6366f1', '#f97316', '#64748b']

  const getCategoryColor = (categoryName) => {
    const category = CATEGORIES.find(cat => cat.name === categoryName)
    return category ? category.color : 'bg-slate-100 text-slate-600'
  }

  const getCategoryIcon = (categoryName) => {
    const category = CATEGORIES.find(cat => cat.name === categoryName)
    if (!category) return null
    const Icon = category.icon
    return <Icon className="w-5 h-5" />
  }

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card animate-scale-in">
          <div className="flex items-center justify-between mb-3">
            <span className="text-slate-600 font-medium">Total Spent</span>
            <div className="p-2 bg-primary-100 rounded-lg">
              <DollarSign className="w-5 h-5 text-primary-600" />
            </div>
          </div>
          <div className="text-3xl font-bold text-slate-800">
            ${stats.total.toFixed(2)}
          </div>
          <p className="text-sm text-slate-500 mt-2">All time</p>
        </div>

        <div className="card animate-scale-in" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-slate-600 font-medium">This Month</span>
            <div className="p-2 bg-purple-100 rounded-lg">
              <Calendar className="w-5 h-5 text-purple-600" />
            </div>
          </div>
          <div className="text-3xl font-bold text-slate-800">
            ${stats.thisMonthTotal.toFixed(2)}
          </div>
          <div className="flex items-center gap-1 mt-2">
            {stats.percentChange > 0 ? (
              <>
                <ArrowUpRight className="w-4 h-4 text-red-500" />
                <span className="text-sm text-red-500 font-medium">
                  {stats.percentChange}% vs last month
                </span>
              </>
            ) : stats.percentChange < 0 ? (
              <>
                <ArrowDownRight className="w-4 h-4 text-green-500" />
                <span className="text-sm text-green-500 font-medium">
                  {Math.abs(stats.percentChange)}% vs last month
                </span>
              </>
            ) : (
              <span className="text-sm text-slate-500">No change</span>
            )}
          </div>
        </div>

        <div className="card animate-scale-in" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-slate-600 font-medium">Transactions</span>
            <div className="p-2 bg-green-100 rounded-lg">
              <TrendingDown className="w-5 h-5 text-green-600" />
            </div>
          </div>
          <div className="text-3xl font-bold text-slate-800">
            {stats.count}
          </div>
          <p className="text-sm text-slate-500 mt-2">Total expenses</p>
        </div>

        <div className="card animate-scale-in" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-slate-600 font-medium">Top Category</span>
            <div className={`p-2 rounded-lg ${getCategoryColor(stats.topCategory)}`}>
              {getCategoryIcon(stats.topCategory)}
            </div>
          </div>
          <div className="text-3xl font-bold text-slate-800">
            ${stats.topCategoryAmount.toFixed(2)}
          </div>
          <p className="text-sm text-slate-500 mt-2">{stats.topCategory}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Spending by Category */}
        <div className="card animate-slide-up">
          <div className="flex items-center gap-2 mb-6">
            <PieChartIcon className="w-6 h-6 text-primary-600" />
            <h2 className="text-xl font-bold text-slate-800">Spending by Category</h2>
          </div>
          
          {pieData.length > 0 ? (
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-80 flex items-center justify-center text-slate-400">
              No data to display
            </div>
          )}
        </div>

        {/* Last 7 Days */}
        <div className="card animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center gap-2 mb-6">
            <TrendingDown className="w-6 h-6 text-primary-600" />
            <h2 className="text-xl font-bold text-slate-800">Last 7 Days</h2>
          </div>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis 
                  dataKey="date" 
                  tick={{ fill: '#64748b', fontSize: 12 }}
                  axisLine={{ stroke: '#cbd5e1' }}
                />
                <YAxis 
                  tick={{ fill: '#64748b', fontSize: 12 }}
                  axisLine={{ stroke: '#cbd5e1' }}
                  tickFormatter={(value) => `$${value}`}
                />
                <Tooltip 
                  formatter={(value) => [`$${value.toFixed(2)}`, 'Amount']}
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Bar dataKey="amount" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Expenses */}
      <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
        <ExpenseList 
          expenses={expenses.slice(0, 10)} 
          onEdit={onEdit}
          onDelete={onDelete}
        />
      </div>
    </div>
  )
}

export default Dashboard
