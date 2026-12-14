import {useState} from 'react';
import {getJson} from './api.js';
import DateInput from './DateInput.jsx';

export default function BookingForm({rooms, initialRoomId, initialDate, onBooked}) {
  const [form, setForm] = useState({
    roomId: String(initialRoomId || rooms[0]?.id || ''),
    title: '',
    date: initialDate,
    startTime: '09:00',
    endTime: '10:00',
  });
  const [message, setMessage] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const field = (name) => ({
    value: form[name],
    onChange: (event) => {
      setForm((current) => ({...current, [name]: event.target.value}));
      setMessage(null);
    },
  });

  const submit = async (event) => {
    event.preventDefault();
    if (form.endTime <= form.startTime) {
      setMessage({type: 'error', text: 'Giờ kết thúc phải sau giờ bắt đầu.'});
      return;
    }

    setSubmitting(true);
    setMessage(null);
    try {
      await getJson('/api/bookings', {
        method: 'POST',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify(form),
      });
      setMessage({type: 'success', text: 'Đã đặt phòng thành công.'});
      setForm((current) => ({...current, title: ''}));
      onBooked();
    } catch (error) {
      setMessage({type: 'error', text: error.message});
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="booking-form panel" onSubmit={submit}>
      <label>Phòng họp
        <select {...field('roomId')} required>
          {rooms.map((room) => <option key={room.id} value={room.id}>{room.name}</option>)}
        </select>
      </label>
      <label>Tên cuộc họp
        <input {...field('title')} required maxLength="120" placeholder="Nhập tên cuộc họp" />
      </label>
      <label>Ngày
        <DateInput label="Ngày đặt phòng" {...field('date')} required />
      </label>
      <div className="time-fields">
        <label>Từ
          <input type="time" {...field('startTime')} required />
        </label>
        <label>Đến
          <input type="time" {...field('endTime')} required />
        </label>
      </div>
      <button className="button button-primary" type="submit" disabled={submitting}>
        {submitting ? 'Đang đặt phòng…' : 'Đặt phòng'}
      </button>
      {message && <p className={`message message-${message.type}`} role={message.type === 'error' ? 'alert' : 'status'}>{message.text}</p>}
    </form>
  );
}
