// 时间格式化工具函数
export const formatTime = (timeStr) => {
  if (!timeStr) return '';
  return new Date(timeStr).toLocaleString('zh-CN');
};

// 更换令牌测试