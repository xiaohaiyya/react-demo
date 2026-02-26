import { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  // 核心状态
  const [todos, setTodos] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [loading, setLoading] = useState(true);
  // 新增编辑相关状态
  const [editingId, setEditingId] = useState(null); // 正在编辑的待办ID
  const [editTitle, setEditTitle] = useState('');   // 编辑的标题内容
  const [editLoading, setEditLoading] = useState(false); // 编辑加载状态

  // 1. 获取所有待办
  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/todos');
        const data = await res.json();
        if (data.code === 200) {
          setTodos(data.data);
        } else {
          toast.error(`获取待办失败：${data.msg}`);
        }
      } catch (err) {
        toast.error(`网络错误：${err.message}`);
      } finally {
        setLoading(false);
      }
    };
    fetchTodos();
  }, []);

  // 2. 新增待办
  const addTodo = async (e) => {
    e.preventDefault();
    const title = newTitle.trim();
    if (!title) {
      toast.warning('标题不能为空！');
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/todos', { // 替换成你的IP
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title })
      });
      const data = await res.json();
      if (data.code === 200) {
        toast.success('添加成功！');
        // 重新获取列表
        const resRefresh = await fetch('http://localhost:5000/api/todos'); // 替换成你的IP
        const dataRefresh = await resRefresh.json();
        setTodos(dataRefresh.data);
        setNewTitle('');
      } else {
        toast.error(`添加失败：${data.msg}`);
      }
    } catch (err) {
      toast.error(`添加失败：${err.message}`);
    }
  };

  // 3. 切换待办状态
  const toggleTodo = async (todoId) => {
    try {
      const res = await fetch(`http://localhost:5000/api/todos/${todoId}/toggle`, { // 替换成你的IP
        method: 'PUT'
      });
      const data = await res.json();
      if (data.code === 200) {
        setTodos(todos.map(todo => 
          todo.id === todoId ? { ...todo, completed: !todo.completed } : todo
        ));
      } else {
        toast.error(`更新状态失败：${data.msg}`);
      }
    } catch (err) {
      toast.error(`更新失败：${err.message}`);
    }
  };

  // 4. 删除待办
  const deleteTodo = async (todoId) => {
    if (!confirm('确定要删除这个待办吗？')) return;

    try {
      const res = await fetch(`http://localhost:5000/api/todos/${todoId}`, { // 替换成你的IP
        method: 'DELETE'
      });
      const data = await res.json();
      if (data.code === 200) {
        toast.success('删除成功！');
        setTodos(todos.filter(todo => todo.id !== todoId));
      } else {
        toast.error(`删除失败：${data.msg}`);
      }
    } catch (err) {
      toast.error(`删除失败：${err.message}`);
    }
  };

  // 5. 新增：进入编辑模式
  const enterEditMode = (todo) => {
    setEditingId(todo.id);
    setEditTitle(todo.title); // 回显原有标题
  };

  // 6. 新增：提交编辑
  const submitEdit = async (todoId) => {
    const title = editTitle.trim();
    if (!title) {
      toast.warning('标题不能为空！');
      return;
    }

    setEditLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/api/todos/${todoId}/edit`, { // 替换成你的IP
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title })
      });
      const data = await res.json();
      if (data.code === 200) {
        toast.success('编辑成功！');
        setEditingId(null); // 退出编辑模式
        // 重新获取最新列表
        const resRefresh = await fetch('http://localhost:5000/api/todos'); // 替换成你的IP
        const dataRefresh = await resRefresh.json();
        setTodos(dataRefresh.data);
      } else {
        toast.error(`编辑失败：${data.msg}`);
      }
    } catch (err) {
      toast.error(`编辑失败：${err.message}`);
    } finally {
      setEditLoading(false);
    }
  };

  // 7. 新增：取消编辑
  const cancelEdit = () => {
    setEditingId(null);
    setEditTitle('');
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

              {/* 核心修改：编辑模式/普通模式切换 */}
              {editingId === todo.id ? (
                // 编辑模式：输入框 + 确认/取消按钮
                <div style={{ flex: 1, display: 'flex', gap: '8px' }}>
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    style={{
                      flex: 1,
                      padding: '6px',
                      border: '1px solid #3498db',
                      borderRadius: '4px',
                      outline: 'none'
                    }}
                    autoFocus // 进入编辑时自动聚焦
                  />
                  <button
                    onClick={() => submitEdit(todo.id)}
                    disabled={editLoading}
                    style={{
                      padding: '6px 10px',
                      background: '#2ecc71',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}
                  >
                    {editLoading ? '保存中...' : '保存'}
                  </button>
                  <button
                    onClick={cancelEdit}
                    style={{
                      padding: '6px 10px',
                      background: '#95a5a6',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}
                  >
                    取消
                  </button>
                </div>
              ) : (
                // 普通模式：标题（点击可编辑）
                <span
                  onClick={() => enterEditMode(todo)}
                  style={{
                    flex: 1,
                    textDecoration: todo.completed ? 'line-through' : 'none',
                    color: todo.completed ? '#7f8c8d' : '#2c3e50',
                    cursor: 'pointer', // 鼠标悬浮显示手型
                    padding: '6px 0'
                  }}
                >
                  {todo.title}
                </span>
              )}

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

      {/* 提示组件容器 */}
      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}

export default App;