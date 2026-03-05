import { useEffect, useState } from "react";
import type { Pokemon, PokemonListItem } from "../types/pokemon";
import PokemonCard from "./PokemonCard";

interface Props {
  pokemonList: PokemonListItem[];
  search: string;
  typeFilter: string;
  setSelectedPokemon: (pokemon: Pokemon) => void;
}

export default function PokemonList({
  pokemonList,
  search,
  typeFilter,
  setSelectedPokemon,
}: Props) {
  const [detailedPokemon, setDetailedPokemon] = useState<Pokemon[]>([]);

  useEffect(() => {
    async function fetchDetails() {
      const promises = pokemonList.map(p =>
        fetch(p.url).then(res => res.json())
      );
      const results = await Promise.all(promises);
      setDetailedPokemon(results);
    }

    if (pokemonList.length > 0) {
      fetchDetails();
    }
  }, [pokemonList]);

  const filtered = detailedPokemon.filter(p =>
    p.name.includes(search.toLowerCase()) &&
    (typeFilter === "" ||
      p.types.some(t => t.type.name === typeFilter))
  );

  if (detailedPokemon.length === 0) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading Pokémon...</p>
      </div>
    );
  }

  return (
    <div className="grid">
      {filtered.map(pokemon => (
        <PokemonCard
          key={pokemon.id}
          pokemon={pokemon}
          onClick={() => setSelectedPokemon(pokemon)}
        />
      ))}
    </div>
  );
}