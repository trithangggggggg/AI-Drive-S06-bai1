import {createServer} from 'node:http';
import {db} from './db.js';

const send = (response, status, body) => {
  response.writeHead(status, {'content-type': 'application/json; charset=utf-8'});
  response.end(JSON.stringify(body));
};

const validDate = (value) => {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
};
const validTime = (value) => typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value);

const bookingFields = `
  SELECT b.id, b.room_id AS roomId, r.name AS roomName, b.owner, b.title,
         b.date, b.start_time AS startTime, b.end_time AS endTime, b.status
  FROM bookings b JOIN rooms r ON r.id = b.room_id
`;

createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');
  try {
    if (request.method === 'GET' && url.pathname === '/api/rooms') {
      return send(response, 200, db.prepare('SELECT * FROM rooms ORDER BY id').all());
    }

    if (request.method === 'GET' && url.pathname === '/api/bookings') {
      if (url.searchParams.has('date')) {
        const date = url.searchParams.get('date');
        if (!validDate(date)) return send(response, 400, {error: 'Ngày không hợp lệ.'});
        const bookings = db.prepare(`${bookingFields} WHERE b.date = ? AND b.status = 'booked' ORDER BY b.start_time`).all(date);
        return send(response, 200, bookings);
      }
      if (url.searchParams.get('owner') === 'Nam') {
        const bookings = db.prepare(`${bookingFields} WHERE b.owner = ? ORDER BY b.date DESC, b.start_time DESC`).all('Nam');
        return send(response, 200, bookings);
      }
      return send(response, 400, {error: 'Thiếu ngày hoặc người dùng hợp lệ.'});
    }

    if (request.method === 'POST' && url.pathname === '/api/bookings') {
      let raw = '';
      for await (const chunk of request) raw += chunk;
      let input;
      try {
        input = JSON.parse(raw);
      } catch {
        return send(response, 400, {error: 'Dữ liệu đặt phòng không hợp lệ.'});
      }
      const {roomId, title, date, startTime, endTime} = input || {};
      if (!Number.isInteger(Number(roomId)) || !String(title || '').trim() || !validDate(date) ||
          !validTime(startTime) || !validTime(endTime) || endTime <= startTime) {
        return send(response, 400, {error: 'Thông tin đặt phòng chưa hợp lệ.'});
      }
      if (!db.prepare('SELECT id FROM rooms WHERE id = ?').get(roomId)) {
        return send(response, 400, {error: 'Không tìm thấy phòng họp.'});
      }
      const clash = db.prepare(`
        SELECT id FROM bookings
        WHERE room_id = ? AND date = ? AND status = 'booked'
          AND start_time < ? AND end_time > ?
      `).get(roomId, date, endTime, startTime);
      if (clash) return send(response, 409, {error: 'Phòng đã có người đặt trong khung giờ này.'});
      const result = db.prepare(`
        INSERT INTO bookings (room_id, owner, title, date, start_time, end_time)
        VALUES (?, 'Nam', ?, ?, ?, ?)
      `).run(roomId, title.trim(), date, startTime, endTime);
      return send(response, 201, {id: Number(result.lastInsertRowid), ok: true});
    }

    const cancelMatch = url.pathname.match(/^\/api\/bookings\/(\d+)\/cancel$/);
    if (request.method === 'PATCH' && cancelMatch) {
      const result = db.prepare(`
        UPDATE bookings SET status = 'cancelled'
        WHERE id = ? AND owner = 'Nam' AND status = 'booked'
      `).run(Number(cancelMatch[1]));
      if (result.changes === 0) {
        return send(response, 404, {error: 'Không tìm thấy lịch có thể hủy.'});
      }
      return send(response, 200, {ok: true, status: 'cancelled'});
    }

    return send(response, 404, {error: 'Không tìm thấy trang hoặc yêu cầu.'});
  } catch (error) {
    console.error(error);
    return send(response, 500, {error: 'Máy chủ gặp lỗi. Vui lòng thử lại.'});
  }
}).listen(5191, () => console.log('API: http://localhost:5191'));
