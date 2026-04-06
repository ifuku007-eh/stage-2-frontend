import { TodoProvider } from './context/TodoContext'
import { TodoList } from './components/TodoList'
import './index.css'

function App() {
  return (
    <TodoProvider>
      <div className="app">
        <TodoList />
      </div>
    </TodoProvider>
  )
}

export default App
