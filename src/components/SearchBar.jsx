function SearchBar({searchTerm, setSearchTerm}){
    return(
        <input
        type="text"
        placeholder="Search for matcha essentials..."
        value={searchTerm}
        onChange={(event) =>setSearchTerm(event.target.value)}
        className="search-bar"
        />
    );
}

export default SearchBar;