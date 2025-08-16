export default function Home() {
  const token = localStorage.getItem("token");

  if (!token) {
    return <p className="text-center text-red-500 mt-10">Unauthorized. Please log in.</p>;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <h1 className="text-4xl font-bold text-gray-800">Welcome to the Home Page 🎉</h1>
      <button
        onClick={() => {
          localStorage.removeItem("token");
          window.location.href = "/login";
        }}
        className="mt-6 px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
      >
        Logout
      </button>
    </div>
  );
}
