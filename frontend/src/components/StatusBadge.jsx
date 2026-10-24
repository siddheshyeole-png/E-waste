// frontend/src/components/StatusBadge.jsx
// StatusBadge displays a color-coded indicator pill for request statuses
//
// Viva Tip: Presentational component used in request tables and dashboard cards.
// It converts the status prop (e.g. 'Pending', 'Scheduled', 'Recycled') into lowercase
// to apply corresponding color styles defined in style.css (.status-pending, etc.).

function StatusBadge({ status }) {
  // Normalize status name for CSS class (e.g. "Pending" -> "pending")
  const statusKey = (status || 'pending').toLowerCase();

  return (
    <span className={`status-badge status-${statusKey}`}>
      <span className="status-dot"></span>
      {status}
    </span>
  );
}

export default StatusBadge;

