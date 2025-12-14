export default function Searchbar({ value, onChange, onEnter }) {
  return (
    <div className="w-full mb-6 max-w-md">
      <input
        type="text"
        placeholder="Enter city name"
        className="w-full px-3 py-2 rounded border"
        value={value}
        onChange={onChange}
        onKeyDown={(e) => e.key === "Enter" && onEnter()}
      />
    </div>
  );
}
