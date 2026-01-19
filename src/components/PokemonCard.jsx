const PokemonCard = ({ pokemon }) => {
  return (
    <div className="border-2 border-pink-400 rounded-lg p-8 text-center">
      <h2 className="text-xl font-semibold mb-4">
        {pokemon.name} ({pokemon._id.slice(-3)})
      </h2>

      <div className="mx-auto w-40 h-40 border border-pink-300 rounded-md mb-6 flex items-center justify-center">
        <img
          src={pokemon.image}
          alt={pokemon.name}
          className="w-32 h-32 object-contain"
        />
      </div>

      <div className="grid grid-cols-3 text-sm font-semibold border-b pb-2 mb-2">
        <span>Ability</span>
        <span>Type</span>
        <span>Damage</span>
      </div>
      <div className="grid grid-cols-3 text-sm py-1">
        <span>Thunder</span>
        <span>Electric</span>
        <span>100</span>
      </div>
      <div className="grid grid-cols-3 text-sm py-1">
        <span>Discharge</span>
        <span>Electric</span>
        <span>35</span>
      </div>
    </div>
  );
};

export default PokemonCard;
