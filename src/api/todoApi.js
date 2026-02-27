// 接口统一封装：便于后续修改地址/添加拦截器
const API_BASE_URL = 'http://localhost:5000'; // 部署时替换为Replit地址

// 获取待办列表（支持筛选）
export const fetchTodos = async (filterType = 'all') => {
  try {
    const res = await fetch(`${API_BASE_URL}/api/todos?filter=${filterType}`);
    const data = await res.json();
    return data;
  } catch (err) {
    throw new Error(`获取待办失败：${err.message}`);
  }
};

// 获取待办统计
export const fetchTodoStats = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/api/todos/stats`);
    const data = await res.json();
    return data;
  } catch (err) {
    throw new Error(`获取统计数据失败：${err.message}`);
  }
};

// 新增待办
export const addTodo = async (title) => {
  try {
    const res = await fetch(`${API_BASE_URL}/api/todos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    });
    const data = await res.json();
    return data;
  } catch (err) {
    throw new Error(`新增待办失败：${err.message}`);
  }
};

// 切换待办状态
export const toggleTodo = async (todoId) => {
  try {
    const res = await fetch(`${API_BASE_URL}/api/todos/${todoId}/toggle`, {
      method: 'PUT'
    });
    const data = await res.json();
    return data;
  } catch (err) {
    throw new Error(`切换状态失败：${err.message}`);
  }
};

// 删除单个待办
export const deleteTodo = async (todoId) => {
  try {
    const res = await fetch(`${API_BASE_URL}/api/todos/${todoId}`, {
      method: 'DELETE'
    });
    const data = await res.json();
    return data;
  } catch (err) {
    throw new Error(`删除待办失败：${err.message}`);
  }
};

// 批量删除已完成
export const clearCompletedTodos = async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/api/todos/clear-completed`, {
      method: 'DELETE'
    });
    const data = await res.json();
    return data;
  } catch (err) {
    throw new Error(`批量删除失败：${err.message}`);
  }
};

// 编辑待办标题
export const editTodoTitle = async (todoId, title) => {
  try {
    const res = await fetch(`${API_BASE_URL}/api/todos/${todoId}/edit`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    });
    const data = await res.json();
    return data;
  } catch (err) {
    throw new Error(`编辑待办失败：${err.message}`);
  }
};