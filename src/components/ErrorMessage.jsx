function ErrorMessage({ message }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <span className="text-6xl mb-4">😕</span>
      <h2 className="text-2xl font-bold text-red-400 mb-2">Oops!</h2>
      <p className="text-gray-400 text-lg">{message}</p>
    </div>
  );
}

export default ErrorMessage;