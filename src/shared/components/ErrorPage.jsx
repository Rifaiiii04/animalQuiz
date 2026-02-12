import { useRouteError, Link } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow p-6 text-center">
        <h1 className="text-2xl font-bold mb-2">Terjadi Kesalahan</h1>

        <p className="text-gray-600 mb-4">
          {error?.status === 404
            ? "Halaman tidak ditemukan."
            : "Terjadi kesalahan pada aplikasi."}
        </p>

        {import.meta.env.DEV && (
          <pre className="text-left text-xs bg-gray-100 p-2 rounded mb-4 overflow-auto">
            {error?.message || JSON.stringify(error, null, 2)}
          </pre>
        )}

        <Link
          to="/"
          className="inline-block px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Kembali ke Dashboard
        </Link>
      </div>
    </div>
  );
}
