// src/App.jsx
import { useState, useEffect } from 'react'
import ExpenseForm from './components/ExpenseForm'
import ExpenseFilter from './components/ExpenseFilter'
import ExpenseList from './components/ExpenseList'
import Summary from './components/Summary'
import './App.css'

function App() {
// （localStorageから読み込む）
const [expenses, setExpenses] = useState(() => {
  const saved = localStorage.getItem('expenses')
  return saved ? JSON.parse(saved) : []
})

  const [filterCategory, setFilterCategory] = useState('すべて')

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses))
  }, [expenses])  // expensesが変わるたびに保存する

  const addExpense = (newExpense) => {
    setExpenses([...expenses, newExpense])  // useState の配列に追加
}

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id))  // 指定したID以外を残す
}

  const clearAll = () => {
    if (expenses.length === 0) return
    const ok = window.confirm('すべての支出を削除します。よろしいですか？')
    if (!ok) return
    setExpenses([])
    localStorage.removeItem('expenses')
  }


  const filteredExpenses =
   filterCategory === 'すべて'
    ? expenses
    : expenses.filter((expense) => expense.category === filterCategory)


  return (
    <div className="app">
      <h1>支出トラッカー</h1>
      <ExpenseForm onAdd={addExpense} onClearAll={clearAll} hasExpenses={expenses.length > 0} />
      <Summary expenses={filteredExpenses} />
      <ExpenseFilter
        currentFilter={filterCategory}
        onFilterChange={setFilterCategory}
      />
      <ExpenseList expenses={filteredExpenses} onDelete={deleteExpense} />
    </div>
  )
}

export default App