const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="relative w-16 h-16">
        {/* Spinning circle */}
        <div className="absolute inset-0 border-4 border-blue-200 rounded-full animate-spin border-t-blue-600"></div>
        {/* Center dot */}
        <div className="absolute inset-4 bg-blue-600 rounded-full animate-pulse"></div>
      </div>
      <p className="ml-4 text-lg font-semibold text-gray-700">Loading...</p>
    </div>
  );
};

export default LoadingSpinner;
