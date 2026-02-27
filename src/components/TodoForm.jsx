import { useState } from 'react';
import { addTodo } from '../api/todoApi';

const TodoForm = ({ onTodoAdded }) => {
  const [newTitle, setNewTitle] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const title = newTitle.trim();
    if (!title) {
      alert('标题不能为空！');
      return;
    }

    try {
      const data = await addTodo(title);
      if (data.code === 200 || data.code === 201) {
        alert('添加成功！');
        setNewTitle('');
        onTodoAdded(); // 通知父组件刷新列表
      } else {
        alert(`添加失败：${data.msg}`);
      }
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px', display: 'flex' }}>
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
          outline: 'none',
          fontSize: '16px'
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
          cursor: 'pointer',
          fontSize: '16px'
        }}
      >
        添加
      </button>
    </form>
  );
};

export default TodoForm;