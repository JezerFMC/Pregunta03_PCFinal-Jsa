function SearchInput({ value, onChange }) {
  return (
    <label>
      Buscar universidad:
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Escribe un nombre"
      />
    </label>
  );
}

export default SearchInput;
