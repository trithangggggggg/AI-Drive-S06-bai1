export async function getJson(url, options = {}) {
  let response;
  try {
    response = await fetch(url, options);
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new Error('Không thể kết nối đến máy chủ. Vui lòng thử lại.');
  }

  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error('Máy chủ trả về dữ liệu không hợp lệ.');
  }

  if (!response.ok) {
    throw new Error(result.error || 'Không thể hoàn tất yêu cầu. Vui lòng thử lại.');
  }
  return result;
}
