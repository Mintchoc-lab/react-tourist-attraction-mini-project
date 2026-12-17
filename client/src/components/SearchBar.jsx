function SearchBar({ searchText, onSearchChange }) {
  return (
    <div style={{ margin: "24px 0 40px 0" }}>
      <label
        htmlFor="search-input"
        style={{ display: "block", marginBottom: "8px", fontWeight: "500" }}
      >
        ค้นหาที่เที่ยว
      </label>
      <input
        id="search-input"
        type="text"
        placeholder="หาที่เที่ยวแล้วไปกัน ..."
        value={searchText}
        onChange={(e) => onSearchChange(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          border: "none",
          borderBottom: "1px solid #ccc",
          fontSize: "16px",
          textAlign: "center",
          outline: "none",
        }}
      />
    </div>
  );
}

export default SearchBar;