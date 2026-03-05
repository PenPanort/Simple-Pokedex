interface Props {
  typeFilter: string;
  setTypeFilter: (value: string) => void;
}

const types = [
  "all",
  "normal",
  "fire",
  "water",
  "electric",
  "grass",
  "ice",
  "fighting",
  "poison",
  "ground",
  "flying",
  "psychic",
  "bug",
  "rock",
  "ghost",
  "dragon",
  "dark",
  "steel",
  "fairy",
];

const typeColors: Record<string, string> = {
  all: "#dc2626",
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

export default function Filter({ typeFilter, setTypeFilter }: Props) {
  return (
    <div className="filter">
      <h3>Filter by Type</h3>
      <div className="filter-buttons">
        {types.map((type) => {
          const isActive = typeFilter === (type === "all" ? "" : type);
          const color = typeColors[type] || "#dc2626";
          return (
            <button
              key={type}
              className="filter-btn"
              onClick={() => setTypeFilter(type === "all" ? "" : type)}
              style={{
                background: isActive ? color : "white",
                color: isActive ? "white" : color,
                borderColor: color,
              }}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          );
        })}
      </div>
    </div>
  );
}