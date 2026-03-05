import type { Pokemon } from "../types/pokemon";

interface Props {
  pokemon: Pokemon;
  onClick: () => void;
}

const typeColors: Record<string, string> = {
  normal: "#A8A878",
  fire: "#F08030",
  water: "#6890F0",
  electric: "#F8D030",
  grass: "#78C850",
  ice: "#98D8D8",
  fighting: "#C03028",
  poison: "#A040A0",
  ground: "#E0C068",
  flying: "#A890F0",
  psychic: "#F85888",
  bug: "#A8B820",
  rock: "#B8A038",
  ghost: "#705898",
  dragon: "#7038F8",
  dark: "#705848",
  steel: "#B8B8D0",
  fairy: "#EE99AC",
};

export default function PokemonCard({ pokemon, onClick }: Props) {
  const primaryType = pokemon.types[0]?.type.name || "normal";
  const backgroundColor = typeColors[primaryType] || "#A8A878";

  return (
    <div className="card" onClick={onClick}>
      <div className="card-background" style={{ backgroundColor }} />
      <div className="card-content">
        <div className="pokemon-number">#{String(pokemon.id).padStart(3, "0")}</div>
        <img
          src={pokemon.sprites.other["official-artwork"].front_default}
          alt={pokemon.name}
          width="120"
        />
        <h3>{pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h3>
        <div className="type-badges">
          {pokemon.types.map((t) => (
            <span
              key={t.type.name}
              className="type-badge"
              style={{
                backgroundColor: typeColors[t.type.name] || "#A8A878",
              }}
            >
              {t.type.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}