import { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoFilter from './components/TodoFilter';
import TodoList from './components/TodoList';
import { fetchTodos, fetchTodoStats } from './api/todoApi';

function App() {
  // 核心状态
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState('all');
  const [stats, setStats] = useState({ total: 0, completed: 0, uncompleted: 0 });

  // 加载待办列表
  const loadTodos = async () => {
    try {
      setLoading(true);
      const data = await fetchTodos(filterType);
      if (data.code === 200) {
        setTodos(data.data);
      } else {
        alert(`获取待办失败：${data.msg}`);
      }
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 加载统计数据
  const loadStats = async () => {
    try {
      const data = await fetchTodoStats();
      if (data.code === 200) {
        setStats(data.data);
      }
    } catch (err) {
      console.error(err.message);
    }
  };

  // 初始化加载
  useEffect(() => {
    loadTodos();
    loadStats();
  }, [filterType]);

  // 加载中提示
  if (loading) {
    return <div style={{ padding: '20px', textAlign: 'center' }}>加载待办列表中...</div>;
  }

  return (
    <div style={{ maxWidth: '700px', margin: '30px auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'center', color: '#2c3e50' }}>待办清单 📋</h1>
      
      {/* 新增待办表单 */}
      <TodoForm onTodoAdded={() => { loadTodos(); loadStats(); }} />
      
      {/* 筛选+统计 */}
      <TodoFilter
        filterType={filterType}
        setFilterType={setFilterType}
        stats={stats}
        onFilterChange={loadTodos}
        onClearCompleted={() => { loadTodos(); loadStats(); }}
      />
      
      {/* 待办列表 */}
      <TodoList
        todos={todos}
        filterType={filterType}
        onTodoUpdated={() => { loadTodos(); loadStats(); }}
      />
    </div>
  );
}

export default App;