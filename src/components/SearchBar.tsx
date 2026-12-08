import { useState, useEffect } from "react";

type SearchBarProps = {
    onSearch: (query: string) => void;
}

function SearchBar({ onSearch }: SearchBarProps) {
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        const id = setTimeout(() => {
            handleSearch()
        }, 250);
        return () => {
            clearTimeout(id)
        }
    }, [searchQuery])

    function handleSearch() {
        onSearch(searchQuery.trim());
    }

    return (
        <div className="flex flex-row gap-3">
            <div className="relative w-full max-w-170">
                <input type="text" placeholder="Search" className="text-lg outline-none px-2 py-2 max-w-170 w-full h-12 bg-neutral-900 border border-neutral-700 focus:border-2 focus:border-neutral-500 rounded-xl" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} />
            </div>
        </div>
    );
};

export default SearchBar;