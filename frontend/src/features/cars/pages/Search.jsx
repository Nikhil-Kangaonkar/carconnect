import './Search.css'

const Search = () => {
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
        >
          <label htmlFor="car-search" className="sr-only"></label>
          <input
            type="text"
            id="car-search"
            placeholder="Search by model, company, or feature"
          />
          <button type="submit">Search</button>
        </form>
      </section>
  )
}

export default Search
