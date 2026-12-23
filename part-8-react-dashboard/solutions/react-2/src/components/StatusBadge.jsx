// "Needs support" → "status-needs-support"
export default function StatusBadge({ status }) {
  const className = `status-badge status-${status.toLowerCase().replaceAll(" ", "-")}`;
  return <span className={className}>{status}</span>;
}
