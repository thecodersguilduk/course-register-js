// children lets the parent put any content under the title
export default function Header({ title, children }) {
  return (
    <header className="dashboard-header">
      <h1>{title}</h1>
      {children}
    </header>
  );
}
