// A controlled input: React owns the value, and every keystroke goes through state
export default function SearchBox({ value, onChange }) {
  return (
    <div className="search">
      <label htmlFor="search">Search by name</label>
      <input
        id="search"
        type="search"
        placeholder="e.g. Asha"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
