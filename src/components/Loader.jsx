const Loader = ({ name }) => {
  return (
    <div className="border-2 border-dashed border-pink-300 rounded-lg p-10 text-center">
      
      <h2 className="text-xl font-semibold mb-6">
        Loading {name}... (xxx)
      </h2>
      <div className="mx-auto w-32 h-32 border-2 border-dashed border-pink-300 rounded-md flex items-center justify-center">
        <div className="flex gap-2">
          <span className="w-2 h-2 bg-pink-500 rounded-full animate-bounce"></span>
          <span className="w-2 h-2 bg-pink-500 rounded-full animate-bounce delay-150"></span>
          <span className="w-2 h-2 bg-pink-500 rounded-full animate-bounce delay-300"></span>
        </div>
      </div>

      {/* Table header */}
      <div className="flex justify-center gap-12 text-sm text-gray-500 mt-6">
        <span>Ability</span>
        <span>Type</span>
        <span>Damage</span>
      </div>

    </div>
  );
};

export default Loader;
