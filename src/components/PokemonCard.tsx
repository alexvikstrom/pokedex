import type { Pokemon } from "../App";

type PokemonCardProps = {
    pokemon: Pokemon;
    onClick: () => void;
    favoritePokemonList: number[];
    onFavoriteToggle: (id: number) => void;
}

function PokemonCard({ pokemon, onClick, favoritePokemonList, onFavoriteToggle }: PokemonCardProps) {
    const isFavorite = favoritePokemonList.includes(pokemon.id);

    return (
        <li className="relative w-full flex flex-col gap-4 bg-neutral-900 rounded-2xl hover:cursor-pointer" onClick={onClick}>
            <button className="absolute top-3 right-3 z-10 p-2 hover:cursor-pointer rounded-full hover:bg-white/10 transition-colors" onClick={(event) => { event.stopPropagation(); onFavoriteToggle(pokemon.id); }}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={isFavorite ? "#eab308" : "none"} stroke={isFavorite ? "#eab308" : "currentColor"} strokeWidth="2" className="w-6 h-6 text-neutral-400">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.563.563 0 0 0-.586 0l-4.725 2.885a.562.562 0 0 1-.84-.61l1.285-5.385a.563.563 0 0 0-.182-.557L3.04 10.385a.563.563 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345l2.125-5.111Z" />
                </svg>
            </button>
            <img src={pokemon.sprites.other["official-artwork"].front_default}></img>
            <div className="px-4 pb-4 flex flex-col gap-2">
                <h5 className="text-neutral-400 text-sm">#{pokemon.id.toString().padStart(4, "0")}</h5>
                <h2 className="text-2xl font-semibold capitalize">{pokemon.name}</h2>
            </div>
        </li>
    );
}

export default PokemonCard;