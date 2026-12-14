import {formatDate} from './date.js';

export default function DateInput({label, value, onChange, required}) {
  return (
    <span className="date-control">
      <span className="date-value" aria-hidden="true">{formatDate(value) || 'dd/mm/yyyy'}</span>
      <input type="date" aria-label={label} value={value} onChange={onChange} required={required} />
    </span>
  );
}
