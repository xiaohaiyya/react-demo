import TodoItem from './TodoItem';

const TodoList = ({ todos, filterType, onTodoUpdated }) => {
  if (todos.length === 0) {
    return (
      <div style={{ textAlign: 'center', color: '#7f8c8d', padding: '20px', fontSize: '16px' }}>
        {filterType === 'all' ? '暂无待办事项，添加一个吧！' : 
         filterType === 'completed' ? '暂无已完成的待办～' : '暂无未完成的待办，真棒！'}
      </div>
    );
  }

  return (
    <div>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onTodoUpdated={onTodoUpdated} />
      ))}
    </div>
  );
};

export default TodoList;