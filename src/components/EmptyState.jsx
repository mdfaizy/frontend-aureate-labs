const EmptyState = () => {
  return (
    <div className="border-2 border-dashed border-pink-300 rounded-lg p-10 text-center">
      <h2 className="text-xl font-semibold mb-6">
        No Pokemon Yet! (xxx)
      </h2>

      <div className="mx-auto w-40 h-40 border-2 border-dashed border-pink-300 flex items-center justify-center rounded-md mb-6">
        <p className="text-gray-500 text-sm">
          Please submit a pokemon!
        </p>
      </div>

      <div className="flex justify-center gap-12 text-sm text-gray-500">
        <span>Ability</span>
        <span>Type</span>
        <span>Damage</span>
      </div>
    </div>
  );
};

export default EmptyState;
