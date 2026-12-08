import type { Pokemon } from "../App";

type PokemonModalProps = {
    pokemon: Pokemon;
    onClose: () => void;
}

function PokemonModal({ pokemon, onClose }: PokemonModalProps) {
    function formatHeight(height: number) {
        const totalInches = height * 10 / 2.54;

        const feet = Math.floor(totalInches / 12);
        const inches = Math.round(totalInches % 12);

        return `${feet}' ${inches.toString().padStart(2, "0")}"`;
    }

    function formatWeight(weight: number) {
        const pounds = weight / 10 * 2.20462;

        return `${pounds.toFixed(1)} lbs`;
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={onClose}>
            <div className="relative w-full max-w-lg max-h-[90dvh] overflow-y-auto bg-neutral-900 rounded-2xl p-6" onClick={(event) => event.stopPropagation()}>
                <button onClick={onClose} className="absolute top-4 right-4 text-neutral-400 text-4xl hover:text-white hover:cursor-pointer">x</button>

                <img src={pokemon.sprites.other["official-artwork"].front_default} alt="" className="w-64 mx-auto" />

                <h2 className="text-3xl font-bold capitalize">{pokemon.name}</h2>

                <p className="text-neutral-400">#{pokemon.id.toString().padStart(4, "0")}</p>

                <div className="mt-4">
                    <h3 className="font-semibold text-lg">Types</h3>
                    <div className="flex gap-2 mt-2">
                        {pokemon.types.map((type) => (
                            <span key={type} className="bg-neutral-800 px-3 py-1 rounded-lg capitalize">{type}</span>
                        ))}
                    </div>
                </div>
                <div className="mt-4">
                    <h3 className="font-semibold text-lg">Size</h3>
                    <div className="flex flex-col gap-2 mt-2">
                        <div className="flex gap-1">
                            <h5 className="font-semibold text-md">Height:</h5>
                            <p>{formatHeight(pokemon.height)}</p>
                        </div>
                        <div className="flex gap-1">
                            <h5 className="font-semibold text-md">Weight:</h5>
                            <p>{formatWeight(pokemon.weight)}</p>
                        </div>
                    </div>
                </div>
                <div className="mt-4">
                    <h3 className="font-semibold text-lg">Abilities</h3>
                    <div className="flex gap-2 mt-2">
                        {pokemon.abilities.map((ability) => (
                            <span key={ability} className="bg-neutral-800 px-3 py-1 rounded-lg capitalize">{ability}</span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default PokemonModal;