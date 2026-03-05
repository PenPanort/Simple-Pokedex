import { useEffect, useState, useRef } from "react";
import { Layout } from "./components/Layout";
import SearchBar from "./components/SearchBar";
import Filter from "./components/Filter";
import PokemonList from "./components/PokemonList";
import PokemonDetail from "./components/PokemonDetail";
import type { Pokemon, PokemonListItem } from "./types/pokemon";

const API_URL = "https://pokeapi.co/api/v2/pokemon?limit=151";

// generate once at module scope so values stay consistent and linter stays happy
const initialParticles = Array.from({ length: 20 }, () => ({
  left: `${Math.random() * 100}%`,
  width: `${Math.random() * 20 + 10}px`,
  height: `${Math.random() * 20 + 10}px`,
  animationDelay: `${Math.random() * 20}s`,
}));

function App() {
  const [pokemonList, setPokemonList] = useState<PokemonListItem[]>([]);
  const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const detailRef = useRef<HTMLDivElement>(null);

  // Fetch initial list
  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setPokemonList(data.results));
  }, []);

  // Auto-scroll to detail when Pokemon is selected
  useEffect(() => {
    if (selectedPokemon && detailRef.current) {
      setTimeout(() => {
        detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  }, [selectedPokemon]);

  // particle properties are generated once at module load time to keep the
  // component pure and avoid lint complaints about impure functions in render.
  const particles = initialParticles;

  return (
    <Layout>
      <div className="particles">
        {particles.map((style, i) => (
          <div key={i} className="particle" style={style} />
        ))}
      </div>
      <SearchBar search={search} setSearch={setSearch} />
      <Filter typeFilter={typeFilter} setTypeFilter={setTypeFilter} />
      <PokemonList
        pokemonList={pokemonList}
        search={search}
        typeFilter={typeFilter}
        setSelectedPokemon={setSelectedPokemon}
      />
      {selectedPokemon && (
        <div ref={detailRef}>
          <PokemonDetail pokemon={selectedPokemon} />
        </div>
      )}
    </Layout>
  );
}

export default App;