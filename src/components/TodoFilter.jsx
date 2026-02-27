import { clearCompletedTodos } from '../api/todoApi';

const TodoFilter = ({ filterType, setFilterType, stats, onFilterChange, onClearCompleted }) => {
  const handleClearCompleted = async () => {
    if (stats.completed === 0) {
      alert('暂无已完成待办可删除！');
      return;
    }
    if (!confirm('确定要删除所有已完成的待办吗？')) return;

    try {
      const data = await clearCompletedTodos();
      if (data.code === 200) {
        alert(data.msg);
        onClearCompleted(); // 通知父组件刷新
      } else {
        alert(`批量删除失败：${data.msg}`);
      }
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <>
      {/* 统计信息 */}
      <div style={{ textAlign: 'center', marginBottom: '15px', fontSize: '14px', color: '#666' }}>
        总数：{stats.total} | 已完成：{stats.completed} | 未完成：{stats.uncompleted}
      </div>

      {/* 筛选+批量删除按钮 */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
        <div>
          <button
            onClick={() => {
              setFilterType('all');
              onFilterChange('all');
            }}
            style={{
              padding: '6px 12px',
              marginRight: '8px',
              background: filterType === 'all' ? '#3498db' : '#eee',
              color: filterType === 'all' ? 'white' : '#333',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            全部
          </button>
          <button
            onClick={() => {
              setFilterType('completed');
              onFilterChange('completed');
            }}
            style={{
              padding: '6px 12px',
              marginRight: '8px',
              background: filterType === 'completed' ? '#2ecc71' : '#eee',
              color: filterType === 'completed' ? 'white' : '#333',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            已完成
          </button>
          <button
            onClick={() => {
              setFilterType('uncompleted');
              onFilterChange('uncompleted');
            }}
            style={{
              padding: '6px 12px',
              background: filterType === 'uncompleted' ? '#e67e22' : '#eee',
              color: filterType === 'uncompleted' ? 'white' : '#333',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            未完成
          </button>
        </div>
        <button
          onClick={handleClearCompleted}
          style={{
            padding: '6px 12px',
            background: '#e74c3c',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          清空已完成
        </button>
      </div>
    </>
  );
};

export default TodoFilter;