import { useMemo, useState } from "react";

const rows = ["A", "B", "C", "D", "E", "F"];
const seatsPerRow = 10;
const unavailable = ["A3", "A4", "B6", "B7", "C2", "C3", "D8", "E5", "E6", "F1"];

export default function SeatSelection({ onContinue }) {
  const [selected, setSelected] = useState([]);
  const price = 180;
  const allSeats = useMemo(() => rows.flatMap((row) =>
    Array.from({ length: seatsPerRow }, (_, index) => `${row}${index + 1}`)
  ), []);

  function toggleSeat(seat) {
    if (unavailable.includes(seat)) return;
    setSelected((current) =>
      current.includes(seat) ? current.filter((item) => item !== seat) :
      current.length < 8 ? [...current, seat] : current
    );
  }

  return (
    <section className="seat-panel">
      <div className="screen"><span>SCREEN THIS WAY</span></div>
      <div className="seat-map">
        {rows.map((row) => (
          <div className="seat-row" key={row}>
            <span className="row-label">{row}</span>
            {Array.from({ length: seatsPerRow }, (_, index) => {
              const seat = `${row}${index + 1}`;
              const status = unavailable.includes(seat) ? "unavailable" : selected.includes(seat) ? "selected" : "";
              return <button key={seat} className={`seat ${status}`} onClick={() => toggleSeat(seat)} disabled={unavailable.includes(seat)} aria-label={`Seat ${seat}`}>{index + 1}</button>;
            })}
            <span className="row-label">{row}</span>
          </div>
        ))}
      </div>
      <div className="seat-legend">
        <span><i className="seat-dot available-dot" /> Available</span>
        <span><i className="seat-dot selected-dot" /> Selected</span>
        <span><i className="seat-dot unavailable-dot" /> Occupied</span>
      </div>
      <div className="seat-summary">
        <div><strong>{selected.length} seats selected</strong><p>{selected.length ? selected.join(", ") : "Choose your seats"}</p></div>
        <div className="seat-total">₹{selected.length * price}</div>
      </div>
      <button className="primary-button full-button" disabled={!selected.length} onClick={() => onContinue(selected, selected.length * price)}>Continue to checkout</button>
    </section>
  );
}