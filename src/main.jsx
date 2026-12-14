import {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import BookingForm from './BookingForm.jsx';
import DateInput from './DateInput.jsx';
import {getJson} from './api.js';
import {formatDate, todayIso} from './date.js';
import './styles.css';

function App() {
  const [page, setPage] = useState('rooms');
  const [rooms, setRooms] = useState([]);
  const [roomsError, setRoomsError] = useState('');
  const [selectedDate, setSelectedDate] = useState(todayIso);
  const [bookingSelection, setBookingSelection] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [listError, setListError] = useState('');
  const [notice, setNotice] = useState('');
  const [cancellingId, setCancellingId] = useState(null);
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    getJson('/api/rooms', {signal: controller.signal})
      .then(setRooms)
      .catch((error) => {
        if (error.name !== 'AbortError') setRoomsError(error.message);
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (page === 'booking') return;
    const controller = new AbortController();
    const url = page === 'rooms'
      ? `/api/bookings?date=${encodeURIComponent(selectedDate)}`
      : '/api/bookings?owner=Nam';
    setLoading(true);
    setListError('');
    getJson(url, {signal: controller.signal})
      .then(setBookings)
      .catch((error) => {
        if (error.name !== 'AbortError') setListError(error.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [page, selectedDate, refresh]);

  const openPage = (nextPage) => {
    setNotice('');
    setPage(nextPage);
  };

  const bookRoom = (roomId) => {
    setBookingSelection({roomId, date: selectedDate});
    openPage('booking');
  };

  const cancelBooking = async (booking) => {
    if (!window.confirm(`Bạn có chắc muốn hủy lịch “${booking.title}”?`)) return;
    setCancellingId(booking.id);
    setListError('');
    setNotice('');
    try {
      await getJson(`/api/bookings/${booking.id}/cancel`, {method: 'PATCH'});
      setNotice('Đã hủy lịch thành công.');
      setRefresh((value) => value + 1);
    } catch (error) {
      setListError(error.message);
    } finally {
      setCancellingId(null);
    }
  };

  const title = page === 'rooms' ? 'Phòng họp' : page === 'mine' ? 'Lịch của tôi' : 'Đặt phòng';

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <div className="brand">Đặt phòng họp</div>
          <nav className="navigation" aria-label="Điều hướng chính">
            <button type="button" className={page === 'booking' ? 'active' : ''} aria-current={page === 'booking' ? 'page' : undefined} onClick={() => openPage('booking')}>Đặt phòng</button>
            <button type="button" className={page === 'rooms' ? 'active' : ''} aria-current={page === 'rooms' ? 'page' : undefined} onClick={() => openPage('rooms')}>Phòng họp</button>
            <button type="button" className={page === 'mine' ? 'active' : ''} aria-current={page === 'mine' ? 'page' : undefined} onClick={() => openPage('mine')}>Lịch của tôi</button>
          </nav>
        </div>
      </header>

      <main className="container">
        <h1>{title}</h1>
        {page === 'rooms' && (
          <>
            <div className="date-toolbar">
              <label className="date-picker">Ngày:
                <DateInput label="Chọn ngày xem phòng" value={selectedDate} onChange={(event) => setSelectedDate(event.target.value || todayIso())} />
              </label>
            </div>
            {roomsError && <p className="message message-error" role="alert">{roomsError}</p>}
            {listError && <p className="message message-error" role="alert">{listError}</p>}
            {loading && <p className="muted" role="status">Đang tải lịch phòng…</p>}
            {!loading && !listError && !roomsError && rooms.length === 0 && <p className="muted">Chưa có phòng họp.</p>}
            {!loading && !listError && rooms.length > 0 && (
              <div className="card-grid">
                {rooms.map((room) => {
                  const reserved = bookings.filter((booking) => booking.roomId === room.id);
                  return (
                    <article className="card" key={room.id}>
                      <h2>{room.name}</h2>
                      <p>Sức chứa: {room.capacity} người</p>
                      {reserved.length ? (
                        <ul className="reserved-times">
                          {reserved.map((booking) => <li key={booking.id}>{booking.startTime}–{booking.endTime} đã đặt</li>)}
                        </ul>
                      ) : <p>Còn trống cả ngày</p>}
                      <button type="button" className="button button-primary" onClick={() => bookRoom(room.id)}>Đặt phòng này</button>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}

        {page === 'mine' && (
          <>
            {notice && <p className="message message-success" role="status">{notice}</p>}
            {listError && <p className="message message-error" role="alert">{listError}</p>}
            {loading && <p className="muted" role="status">Đang tải lịch của bạn…</p>}
            {!loading && !listError && bookings.length === 0 && <p className="muted">Bạn chưa có lịch đặt phòng.</p>}
            {!loading && !listError && bookings.length > 0 && (
              <div className="card-grid">
                {bookings.map((booking) => (
                  <article className="card" key={booking.id}>
                    <h2>{booking.title}</h2>
                    <p>{booking.roomName}</p>
                    <p>{formatDate(booking.date)} · {booking.startTime}–{booking.endTime}</p>
                    <span className={`status status-${booking.status}`}>
                      {booking.status === 'cancelled' ? 'Đã hủy' : 'Đã đặt'}
                    </span>
                    {booking.status !== 'cancelled' && (
                      <button type="button" className="button button-outline" disabled={cancellingId === booking.id} onClick={() => cancelBooking(booking)}>
                        {cancellingId === booking.id ? 'Đang hủy…' : 'Hủy lịch'}
                      </button>
                    )}
                  </article>
                ))}
              </div>
            )}
          </>
        )}

        {page === 'booking' && (
          <>
            {roomsError && <p className="message message-error" role="alert">{roomsError}</p>}
            {!roomsError && rooms.length === 0 && <p className="muted">Đang tải danh sách phòng…</p>}
            {rooms.length > 0 && (
              <BookingForm
                key={`${bookingSelection?.roomId || rooms[0].id}-${bookingSelection?.date || selectedDate}`}
                rooms={rooms}
                initialRoomId={bookingSelection?.roomId}
                initialDate={bookingSelection?.date || selectedDate}
                onBooked={() => setRefresh((value) => value + 1)}
              />
            )}
          </>
        )}
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
