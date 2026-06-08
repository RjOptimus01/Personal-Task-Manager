import "./SearchBar.css";

function SearchBar({ searchTerm, setSearchTerm, inputRef }) {
    return (
        <div className="search-bar">
            <input
                ref={inputRef}
                type="text"
                placeholder="Find a task..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
    );
}

export default SearchBar;
