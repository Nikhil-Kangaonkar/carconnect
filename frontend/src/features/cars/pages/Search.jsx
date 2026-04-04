import "./Search.css";

const Search = ({ value, onChange, onSubmit }) => {
  return (
    <section className="search-section">
      <header className="search-header">
        <p className="header-text">
          Find the right car for every
          <br />
          journey and need.
        </p>
      </header>

      <form
        className="car-search-form"
        role="search"
        aria-label="Search Cars"
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit?.();
        }}
      >
        <label htmlFor="car-search" className="sr-only"></label>
        <input
          type="text"
          id="car-search"
          placeholder="Search by location, brand, fuel, state, or type..."
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
    </section>
  );
};

export default Search;
