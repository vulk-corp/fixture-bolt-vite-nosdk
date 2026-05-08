import { useEffect, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { supabase, Pokemon } from './lib/supabase';
import { PokemonCard } from './components/PokemonCard';
import { AddPokemonForm } from './components/AddPokemonForm';

function App() {
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchPokemon = async () => {
    try {
      const { data, error } = await supabase
        .from('pokemon')
        .select('*')
        .order('pokedex_number', { ascending: true });

      if (error) throw error;
      setPokemon(data || []);
    } catch (error) {
      console.error('Error fetching pokemon:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPokemon();
  }, []);

  const filteredPokemon = pokemon.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.pokedex_number.toString().includes(searchTerm)
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-800 mb-2">
            Pokedex
          </h1>
          <p className="text-gray-600 text-lg">
            Catch and store your Pokemon collection
          </p>
        </header>

        <div className="mb-8 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative flex-1 max-w-md w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search by name or number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <button
            onClick={() => setShowAddForm(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2 shadow-lg hover:shadow-xl"
          >
            <Plus size={20} />
            Add Pokemon
          </button>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-gray-300 border-t-blue-600"></div>
            <p className="mt-4 text-gray-600">Loading Pokedex...</p>
          </div>
        ) : filteredPokemon.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              {searchTerm ? 'No Pokemon Found' : 'Your Pokedex is Empty'}
            </h3>
            <p className="text-gray-600 mb-4">
              {searchTerm ? 'Try a different search term' : 'Start by adding your first Pokemon!'}
            </p>
            {!searchTerm && (
              <button
                onClick={() => setShowAddForm(true)}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium inline-flex items-center gap-2"
              >
                <Plus size={20} />
                Add Your First Pokemon
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredPokemon.map((p) => (
                <PokemonCard key={p.id} pokemon={p} />
              ))}
            </div>
            <div className="mt-8 text-center text-gray-600">
              Showing {filteredPokemon.length} of {pokemon.length} Pokemon
            </div>
          </>
        )}

        {showAddForm && (
          <AddPokemonForm
            onClose={() => setShowAddForm(false)}
            onSuccess={fetchPokemon}
          />
        )}
      </div>
    </div>
  );
}

export default App;
