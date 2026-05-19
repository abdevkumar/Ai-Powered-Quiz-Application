// src/components/LoadingSpinner.jsx
const LoadingSpinner = ({ message = "Loading..." }) => (
  <div className="flex flex-col items-center justify-center py-20 gap-4">
    <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent 
                    rounded-full animate-spin" />
    <p className="text-gray-500 text-sm">{message}</p>
  </div>
);

export default LoadingSpinner;