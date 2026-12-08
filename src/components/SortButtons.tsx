type SortButtonsProps = {
    selectedMode: "All" | "Favorites";
    onModeChange: (mode: "All" | "Favorites") => void;
    favoriteCount: number;

}

function SortButtons({ selectedMode, onModeChange, favoriteCount }: SortButtonsProps) {
    return (
        <div className="flex flex-row gap-2">
            <button className={`px-4 py-2.5 ${selectedMode === "All" ? "bg-neutral-800 hover:bg-neutral-700 border-2 border-neutral-600 hover:border-neutral-500" : "bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 hover:border-neutral-600"} rounded-xl hover:cursor-pointer transition-colors duration-250`} onClick={() => onModeChange("All")}>All</button>
            <button className={`px-4 py-2.5 ${selectedMode === "Favorites" ? "bg-neutral-800 hover:bg-neutral-700 border-2 border-neutral-600 hover:border-neutral-500" : "bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 hover:border-neutral-600"} rounded-xl hover:cursor-pointer transition-colors duration-250`} onClick={() => onModeChange("Favorites")}>Favorites ({favoriteCount})</button>
        </div>
    );
}

export default SortButtons;