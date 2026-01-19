const ErrorBox = ({ message, onRetry }) => {
  return (
    <div className="border-2 border-dashed border-pink-300 rounded-lg p-10 text-center">
      <h2 className="text-xl font-semibold mb-4">
        Error! :( (xxx) )
      </h2>

      <div className="mx-auto w-48 border-2 border-dashed border-pink-300 rounded-md p-4 mb-4">
        <p className="text-sm text-gray-600 mb-3">{message}</p>

        <button
          onClick={onRetry}
          className="bg-red-500 text-white px-4 py-1 rounded-md text-sm"
        >
          Try again
        </button>

        <p className="text-xs text-gray-400 mt-2">
          This error was caught by the error boundary!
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

export default ErrorBox;
