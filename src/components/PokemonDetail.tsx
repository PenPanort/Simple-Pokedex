import type { Pokemon } from "../types/pokemon";

interface Props {
  pokemon: Pokemon;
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

export default function PokemonDetail({ pokemon }: Props) {
  return (
    <div className="detail">
      <div className="detail-header">
        <div className="detail-image-container">
          <img
            src={pokemon.sprites.other["official-artwork"].front_default}
            alt={pokemon.name}
            className="detail-image"
          />
          <div className="pokemon-id-badge">
            #{String(pokemon.id).padStart(3, "0")}
          </div>
        </div>
        <div className="detail-info">
          <h2 className="detail-name">
            {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
          </h2>

          <div className="detail-types">
            {pokemon.types.map((t) => (
              <span
                key={t.type.name}
                className="detail-type-badge"
                style={{
                  backgroundColor: typeColors[t.type.name] || "#A8A878",
                }}
              >
                {t.type.name}
              </span>
            ))}
          </div>

          <div className="detail-section">
            <h3>Abilities</h3>
            <div className="abilities-list">
              {pokemon.abilities.map((a, index) => (
                <span key={index} className="ability-item">
                  {a.ability.name.replace("-", " ")}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="detail-section">
        <h3>Base Stats</h3>
        <div className="stats-grid">
          {pokemon.stats.map((s, index) => (
            <div key={index} className="stat-item">
              <div className="stat-header">
                <span className="stat-name">
                  {s.stat.name.replace("-", " ")}
                </span>
                <span className="stat-value">{s.base_stat}</span>
              </div>
              <div className="stat-bar">
                <div
                  className="stat-fill"
                  style={{
                    width: `${(s.base_stat / 255) * 100}%`,
                    background: `linear-gradient(90deg, #dc2626, #991b1b)`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}