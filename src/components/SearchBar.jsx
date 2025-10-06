export default function SearchBar() {
  return (
    <div className="flex items-top justify-center bg-gray-100">
      <div className="w-full max-w-md">
        <div className="flex items-center bg-white rounded-lg shadow-md px-4 py-2">
          {/* Search Icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.65 6.65a7.5 7.5 0 016.5 10.5z"
            />
          </svg>

          {/* Input */}
          <input
            type="text"
            placeholder="Search customers..."
            className="w-full px-3 py-2 text-gray-700 rounded-full focus:outline-none"
          />

          {/* Button */}
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-full text-sm hover:bg-indigo-700 transition">
            Search
          </button>
        </div>
      </div>
    </div>
  );
}
