import { useEffect, useState } from "react";

import Header from "./components/Header";
import Divider from "./components/Divider";
import SortButtons from "./components/SortButtons";
import SearchBar from "./components/SearchBar";
import PokemonList from "./components/PokemonList";

const API_URL = "https://pokeapi.co/api/v2/pokemon";
const OFFSET_INCREMENT = 12;
const OFFSET_LIMIT = 780;

export type PokemonListItem = {
  id: number;
  name: string;
  url: string;
};

export type Pokemon = {
  id: number;
  name: string;
  sprites: {
    other: {
      "official-artwork": {
        front_default: string;
      };
    };
  };
  types: string[];
  height: number;
  weight: number;
  abilities: string[];
};

function App() {
  const [allPokemon, setAllPokemon] = useState<PokemonListItem[]>([]);
  const [loading, setLoading] = useState(false);

  const [pokemonList, setPokemonList] = useState<Pokemon[]>([]);
  const [offset, setOffset] = useState(0);
  const [fetching, setFetching] = useState(false);

  const [currentSortMode, setCurrentSortMode] = useState<"All" | "Favorites">("All");

  const [favoritePokemonList, setFavoritePokemonList] = useState<number[]>([]);

  const [searchActive, setSearchActive] = useState(false);
  const [matchingList, setMatchingList] = useState<Pokemon[]>([]);

  const displayedPokemon = currentSortMode === "Favorites" ? pokemonList.filter((pokemon) => favoritePokemonList.includes(pokemon.id)) : pokemonList;

  function handleSortModeChange(mode: "All" | "Favorites") {
    if (currentSortMode === mode) return;

    setCurrentSortMode(mode);
  }

  function handleFavoriteToggle(id: number) {
    setFavoritePokemonList((prev) => {
      if (prev.includes(id)) {
        return prev.filter((pokemonId) => pokemonId !== id);
      }

      return [...prev, id]
    })
  }

  async function handleSearch(query: string) {
    if (fetching) return;

    if (!query.trim()) {
      setMatchingList([]);
      setSearchActive(false);
      return;
    }

    setFetching(true);
    setSearchActive(true);

    try {
      const searchablePokemon = currentSortMode === "Favorites" ? allPokemon.filter((pokemon) => favoritePokemonList.includes(pokemon.id)) : allPokemon;

      const matchingPokemon = searchablePokemon.filter((pokemon) => pokemon.name.includes(query.toLowerCase())).slice(0, OFFSET_INCREMENT)

      const requests = matchingPokemon.map(async (pokemon) => {
        const response = await fetch(pokemon.url);

        if (!response.ok) {
          throw new Error(`Failed to fetch ${pokemon.name}`);
        }

        return response.json();
      });

      const values = await Promise.all(requests);

      const pokemonData: Pokemon[] = values.map((pokemon) => ({
        id: pokemon.id,
        name: pokemon.name,
        sprites: pokemon.sprites,
        types: pokemon.types.map(
          (type: { type: { name: string } }) => type.type.name
        ),
        height: pokemon.height,
        weight: pokemon.weight,
        abilities: pokemon.abilities.map(
          (ability: { ability: { name: string } }) => ability.ability.name
        )
      }))

      setMatchingList(pokemonData);
    } catch (error) {
      console.error(error);
    } finally {
      setFetching(false);
    }
  }

  function handleLoadMore() {
    if (fetching) {
      console.log("Returning cause already fetching");
      return;
    }
    if (offset + OFFSET_INCREMENT > OFFSET_LIMIT) {
      const newOffsetIncrement = offset + OFFSET_INCREMENT - OFFSET_LIMIT;

      setOffset((prev) => prev + newOffsetIncrement);

      return
    }

    setOffset((prev) => prev + OFFSET_INCREMENT)
  }

  useEffect(() => {
    async function fetchAllPokemon() {
      setLoading(true);

      try {
        const response = await fetch(`${API_URL}?limit=${OFFSET_LIMIT}&offset=0`);

        if (!response.ok) {
          throw new Error("Couldn't fetch pokémon");
        }

        const data = await response.json();

        setAllPokemon(data.results.map((pokemon: PokemonListItem) => ({
          ...pokemon,
          id: Number(pokemon.url.split("/").filter(Boolean).pop())
        })));
      } catch (error) {
        console.error(error);
      }

      setLoading(false);
    }

    fetchAllPokemon();
  }, []);

  useEffect(() => {
    if (allPokemon.length === 0) {
      return;
    }

    let cancelled = false;

    async function fetchPokemon() {
      setFetching(true);

      try {
        const pokemonBatch = allPokemon.slice(offset, offset + OFFSET_INCREMENT);

        const pokemonRequests = pokemonBatch.map(async (pokemon) => {
          const response = await fetch(pokemon.url)

          if (!response.ok) {
            throw new Error(`Failed to fetch ${pokemon.name}`);
          }

          return response.json();
        });

        const values = await Promise.all(pokemonRequests);

        const pokemonData: Pokemon[] = values.map((pokemon) => ({
          id: pokemon.id,
          name: pokemon.name,
          sprites: pokemon.sprites,
          types: pokemon.types.map(
            (type: { type: { name: string } }) => type.type.name
          ),
          height: pokemon.height,
          weight: pokemon.weight,
          abilities: pokemon.abilities.map(
            (ability: { ability: { name: string } }) => ability.ability.name
          )
        }))

        if (!cancelled) {
          setPokemonList((prev) => [...prev, ...pokemonData]);
        }

      } catch (error) {
        console.error(error);
      } finally {
        if (!cancelled) {
          setFetching(false);
        }
      }
    }

    fetchPokemon();

    return () => {
      cancelled = true;
    }
  }, [offset, allPokemon]);



  if (loading) {
    return (
      <div>
        <h1>Loading Pokémon</h1>
      </div>
    )
  }

  return (
    <div className="min-h-dvh overflow-x-clip bg-neutral-950 text-neutral-100 mx-auto px-6 py-5 md:px-12 md:py-10 2xl:px-80 flex flex-col gap-6">
      <Header />
      <Divider />
      <main className="flex flex-col gap-6">
        <SortButtons selectedMode={currentSortMode} onModeChange={handleSortModeChange} favoriteCount={favoritePokemonList.length} />
        <SearchBar onSearch={handleSearch} />
        <PokemonList
          pokemonList={searchActive ? matchingList : displayedPokemon}
          onLoadMore={handleLoadMore}
          searchActive={searchActive}
          favoritePokemonList={favoritePokemonList}
          onFavoriteToggle={handleFavoriteToggle}
          currentSortMode={currentSortMode}
        />
      </main>
    </div>
  );
};

export default App; 