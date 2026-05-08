import { Pokemon } from '../lib/supabase';

interface PokemonCardProps {
  pokemon: Pokemon;
}

const typeColors: Record<string, string> = {
  fire: 'bg-orange-500',
  water: 'bg-blue-500',
  grass: 'bg-green-500',
  electric: 'bg-yellow-400',
  psychic: 'bg-pink-500',
  ice: 'bg-cyan-400',
  dragon: 'bg-blue-700',
  dark: 'bg-gray-700',
  fairy: 'bg-pink-300',
  normal: 'bg-gray-400',
  fighting: 'bg-red-600',
  flying: 'bg-blue-300',
  poison: 'bg-purple-600',
  ground: 'bg-yellow-600',
  rock: 'bg-yellow-700',
  bug: 'bg-green-600',
  ghost: 'bg-purple-700',
  steel: 'bg-gray-500',
};

export function PokemonCard({ pokemon }: PokemonCardProps) {
  const primaryColor = typeColors[pokemon.type_primary.toLowerCase()] || 'bg-gray-400';
  const secondaryColor = pokemon.type_secondary
    ? typeColors[pokemon.type_secondary.toLowerCase()] || 'bg-gray-400'
    : null;

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
      <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
        {pokemon.image_url ? (
          <img
            src={pokemon.image_url}
            alt={pokemon.name}
            className="h-40 w-40 object-contain"
          />
        ) : (
          <div className="text-6xl">🔮</div>
        )}
        <div className="absolute top-2 right-2 bg-white rounded-full px-3 py-1 text-sm font-bold text-gray-700">
          #{pokemon.pokedex_number.toString().padStart(3, '0')}
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-800 mb-2 capitalize">{pokemon.name}</h3>

        <div className="flex gap-2 mb-3">
          <span className={`${primaryColor} text-white px-3 py-1 rounded-full text-sm font-semibold capitalize`}>
            {pokemon.type_primary}
          </span>
          {secondaryColor && (
            <span className={`${secondaryColor} text-white px-3 py-1 rounded-full text-sm font-semibold capitalize`}>
              {pokemon.type_secondary}
            </span>
          )}
        </div>

        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{pokemon.description}</p>

        {(pokemon.height || pokemon.weight) && (
          <div className="flex gap-4 text-sm text-gray-600 mb-3">
            {pokemon.height && (
              <div>
                <span className="font-semibold">Height:</span> {pokemon.height}m
              </div>
            )}
            {pokemon.weight && (
              <div>
                <span className="font-semibold">Weight:</span> {pokemon.weight}kg
              </div>
            )}
          </div>
        )}

        {(pokemon.hp || pokemon.attack || pokemon.defense) && (
          <div className="grid grid-cols-3 gap-2 text-sm">
            {pokemon.hp && (
              <div className="text-center">
                <div className="text-gray-500">HP</div>
                <div className="font-bold text-red-500">{pokemon.hp}</div>
              </div>
            )}
            {pokemon.attack && (
              <div className="text-center">
                <div className="text-gray-500">ATK</div>
                <div className="font-bold text-orange-500">{pokemon.attack}</div>
              </div>
            )}
            {pokemon.defense && (
              <div className="text-center">
                <div className="text-gray-500">DEF</div>
                <div className="font-bold text-blue-500">{pokemon.defense}</div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
