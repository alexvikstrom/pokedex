import { useState } from "react";

import PokemonCard from "./PokemonCard";
import PokemonModal from "./PokemonModal";

import type { Pokemon } from "../App";

type PokemonListProps = {
    pokemonList: Pokemon[];
    onLoadMore: () => void;
    searchActive: boolean;
    favoritePokemonList: number[];
    onFavoriteToggle: (id: number) => void;
    currentSortMode: "All" | "Favorites";
}

function PokemonList({ pokemonList, onLoadMore, searchActive, favoritePokemonList, onFavoriteToggle, currentSortMode }: PokemonListProps) {
    const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null);

    const showMoreVisible = !searchActive && currentSortMode !== "Favorites"

    return (
        <div className="w-full flex flex-col gap-6">
            {pokemonList.length > 0 ?
                <ul className="w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 2xl:gap-8">
                    {pokemonList.map((pokemon) => (
                        <PokemonCard key={pokemon.id} pokemon={pokemon} onClick={() => setSelectedPokemon(pokemon)} favoritePokemonList={favoritePokemonList} onFavoriteToggle={onFavoriteToggle} />
                    ))}
                </ul>
                :
                <div>
                    <h2 className="text-2xl font-semibold">No matching pokemon</h2>
                </div>
            }

            {showMoreVisible &&
                <div className="w-full flex flex-row justify-center">
                    <button className="bg-neutral-900 hover:bg-neutral-800 rounded-2xl px-3.5 py-2.5 text-2xl font-semibold" onClick={onLoadMore}>Load more Pokémon</button>
                </div>
            }

            {selectedPokemon && (
                <PokemonModal pokemon={selectedPokemon} onClose={() => setSelectedPokemon(null)} />
            )}
        </div>
    );
}

export default PokemonList;