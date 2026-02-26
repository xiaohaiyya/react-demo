import { useState, useEffect } from 'react';

function App() {
  // 状态管理：待办列表、新增标题、加载状态
  const [todos, setTodos] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [loading, setLoading] = useState(true);

  // 初始化：获取所有待办（对接 /api/todos GET）
  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/todos');
        const data = await res.json();
        if (data.code === 200) {
          setTodos(data.data); // 适配后端返回的 data 字段
        } else {
          alert(`获取待办失败：${data.msg}`);
        }
      } catch (err) {
        alert(`网络错误：${err.message}`);
      } finally {
        setLoading(false);
      }
    };
    fetchTodos();
  }, []);

  // 新增待办（对接 /api/todos POST）
  const addTodo = async (e) => {
    e.preventDefault();
    const title = newTitle.trim();
    if (!title) {
      alert('标题不能为空！');
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }) // 适配后端需要的 title 字段
      });
      const data = await res.json();
      if (data.code === 200) {
        // 新增成功后重新获取列表（保证数据最新）
        const resRefresh = await fetch('http://localhost:5000/api/todos');
        const dataRefresh = await resRefresh.json();
        setTodos(dataRefresh.data);
        setNewTitle(''); // 清空输入框
      } else {
        alert(`添加失败：${data.msg}`);
      }
    } catch (err) {
      alert(`添加失败：${err.message}`);
    }
  };

  // 切换待办状态（对接 /api/todos/:id/toggle PUT）
  const toggleTodo = async (todoId) => {
    try {
      const res = await fetch(`http://localhost:5000/api/todos/${todoId}/toggle`, {
        method: 'PUT'
      });
      const data = await res.json();
      if (data.code === 200) {
        // 本地更新状态（避免重复请求）
        setTodos(todos.map(todo => 
          todo.id === todoId ? { ...todo, completed: !todo.completed } : todo
        ));
      } else {
        alert(`更新状态失败：${data.msg}`);
      }
    } catch (err) {
      alert(`更新失败：${err.message}`);
    }
  };

  // 删除待办（对接 /api/todos/:id DELETE）
  const deleteTodo = async (todoId) => {
    if (!confirm('确定要删除这个待办吗？')) return;

    try {
      const res = await fetch(`http://localhost:5000/api/todos/${todoId}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (data.code === 200) {
        // 删除成功后过滤列表
        setTodos(todos.filter(todo => todo.id !== todoId));
      } else {
        alert(`删除失败：${data.msg}`);
      }
    } catch (err) {
      alert(`删除失败：${err.message}`);
    }
  };

  // 加载中提示
  if (loading) {
    return <div style={{ padding: '20px', textAlign: 'center' }}>加载待办列表中...</div>;
  }

  return (
    <div style={{ maxWidth: '700px', margin: '30px auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'center', color: '#2c3e50' }}>待办清单 📋</h1>
      
      {/* 新增待办表单 */}
      <form onSubmit={addTodo} style={{ marginBottom: '20px', display: 'flex' }}>
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="输入新的待办事项..."
          style={{
            flex: 1,
            padding: '10px',
            border: '1px solid #ddd',
            borderRadius: '4px 0 0 4px',
            outline: 'none'
          }}
        />
        <button
          type="submit"
          style={{
            padding: '10px 20px',
            background: '#3498db',
            color: 'white',
            border: 'none',
            borderRadius: '0 4px 4px 0',
            cursor: 'pointer'
          }}
        >
          添加
        </button>
      </form>

      {/* 待办列表 */}
      <div>
        {todos.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#7f8c8d', padding: '20px' }}>
            暂无待办事项，添加一个吧！
          </div>
        ) : (
          todos.map((todo) => (
            <div
              key={todo.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '10px',
                marginBottom: '8px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                background: todo.completed ? '#f8f9fa' : 'white'
              }}
            >
              {/* 状态切换复选框 */}
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                style={{ marginRight: '10px', width: '18px', height: '18px' }}
              />
              {/* 待办标题（完成则划线） */}
              <span
                style={{
                  flex: 1,
                  textDecoration: todo.completed ? 'line-through' : 'none',
                  color: todo.completed ? '#7f8c8d' : '#2c3e50'
                }}
              >
                {todo.title}
              </span>
              {/* 创建时间 */}
              <span style={{ marginRight: '10px', fontSize: '12px', color: '#95a5a6' }}>
                {todo.created_at}
              </span>
              {/* 删除按钮 */}
              <button
                onClick={() => deleteTodo(todo.id)}
                style={{
                  padding: '5px 10px',
                  background: '#e74c3c',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '12px'
                }}
              >
                删除
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;