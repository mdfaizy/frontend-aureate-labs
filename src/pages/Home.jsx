import { useState } from "react";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import EmptyState from "../components/EmptyState";
import Loader from "../components/Loader";
import ErrorBox from "../components/ErrorBox";
import PokemonCard from "../components/PokemonCard";
import { searchPokemon } from "../api/pokemonApi";

const Home = () => {
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchName, setSearchName] = useState("");

  const handleSearch = async (name) => {
    try {
      setLoading(true);
      setError("");
      setPokemon(null);
      setSearchName(name);

      const res = await searchPokemon(name);
      setPokemon(res.data);
    } catch {
      setError("The pokemon you searched is not in the database.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setPokemon(null);
    setError("");
    setSearchName("");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-6">
      <div className="w-full max-w-4xl bg-white rounded-xl p-8 shadow">
        <Header />
        <SearchBar onSearch={handleSearch} />

        <div className="mt-8">
          {!pokemon && !loading && !error && <EmptyState />}
          {loading && <Loader name={searchName} />}
          {error && <ErrorBox message={error} onRetry={reset} />}
          {pokemon && <PokemonCard pokemon={pokemon} />}
        </div>
      </div>
    </div>
  );
};

export default Home;
