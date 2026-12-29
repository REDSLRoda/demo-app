// Gets the text and a change function from its parent (these are "props")
export default function SearchBar({ value, onChange }) {
  return (
    <input type="search" placeholder="Search by name" aria-label="Search by name"
      value={value} onChange={(e) => onChange(e.target.value)} />
  );
}