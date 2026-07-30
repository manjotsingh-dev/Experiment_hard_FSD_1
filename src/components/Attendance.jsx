// Attendance section - another nested component fed purely by props
function Attendance({ records }) {
  return (
    <div className="panel">
      <h2>Attendance Overview</h2>
      <div className="attendance-grid">
        {records.map((r) => (
          <div className="attendance-card" key={r.subject}>
            <h4>{r.subject}</h4>
            <div className="bar-track">
              <div
                className="bar-fill"
                style={{ width: `${r.percent}%`, background: r.percent < 75 ? '#ef4444' : '#22c55e' }}
              />
            </div>
            <span>{r.percent}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Attendance;
