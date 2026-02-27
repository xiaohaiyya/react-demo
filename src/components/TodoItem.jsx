import { useState } from 'react';
import { toggleTodo, deleteTodo, editTodoTitle } from '../api/todoApi';
import { formatTime } from '../utils/formatTime';

const TodoItem = ({ todo, onTodoUpdated }) => {
  // 编辑状态
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editLoading, setEditLoading] = useState(false);

  // 切换待办状态
  const handleToggle = async () => {
    try {
      const data = await toggleTodo(todo.id);
      if (data.code === 200) {
        onTodoUpdated(); // 通知父组件刷新
      } else {
        alert(`更新状态失败：${data.msg}`);
      }
    } catch (err) {
      alert(err.message);
    }
  };

  // 删除待办
  const handleDelete = async () => {
    if (!confirm('确定要删除这个待办吗？')) return;
    try {
      const data = await deleteTodo(todo.id);
      if (data.code === 200) {
        alert('删除成功！');
        onTodoUpdated(); // 通知父组件刷新
      } else {
        alert(`删除失败：${data.msg}`);
      }
    } catch (err) {
      alert(err.message);
    }
  };

  // 进入编辑模式
  const enterEditMode = () => {
    setEditingId(todo.id);
    setEditTitle(todo.title);
  };

  // 提交编辑
  const submitEdit = async () => {
    const title = editTitle.trim();
    if (!title) {
      alert('标题不能为空！');
      return;
    }

    setEditLoading(true);
    try {
      const data = await editTodoTitle(todo.id, title);
      if (data.code === 200) {
        alert('编辑成功！');
        setEditingId(null);
        onTodoUpdated(); // 通知父组件刷新
      } else {
        alert(`编辑失败：${data.msg}`);
      }
    } catch (err) {
      alert(err.message);
    } finally {
      setEditLoading(false);
    }
  };

  // 取消编辑
  const cancelEdit = () => {
    setEditingId(null);
    setEditTitle('');
  };

  return (
    <div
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
        onChange={handleToggle}
        style={{ marginRight: '10px', width: '18px', height: '18px' }}
      />

      {/* 编辑模式/普通模式切换 */}
      {editingId === todo.id ? (
        <div style={{ flex: 1, display: 'flex', gap: '8px' }}>
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && submitEdit()}
            style={{
              flex: 1,
              padding: '6px',
              border: '1px solid #3498db',
              borderRadius: '4px',
              outline: 'none',
              fontSize: '16px',
              background: todo.completed ? '#f8f9fa' : 'white'
            }}
            autoFocus
          />
          <button
            onClick={submitEdit}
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
        <span
          onClick={enterEditMode}
          style={{
            flex: 1,
            textDecoration: todo.completed ? 'line-through' : 'none',
            color: todo.completed ? '#7f8c8d' : '#2c3e50',
            cursor: 'pointer',
            padding: '6px 0',
            fontSize: '16px'
          }}
        >
          {todo.title}
        </span>
      )}

      {/* 创建时间 */}
      <span style={{ marginRight: '10px', fontSize: '12px', color: '#95a5a6' }}>
        {formatTime(todo.created_at)}
      </span>
      
      {/* 删除按钮 */}
      <button
        onClick={handleDelete}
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
  );
};

export default TodoItem;