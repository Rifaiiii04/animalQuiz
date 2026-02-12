import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../features/auth/hooks/useAuth";
import { logout } from "../../features/auth/services/authService";
import Loader from "../components/Loader";

export default function AppLayout() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  if (loading) return <Loader />;
  return (
    <div className="min-h-screen flex  lg:items-center flex-col bg-blue-200">
      <header className="w-full lg:w-220 shadow mt-2 rounded-full  ">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="font-bold">AnimalQuiz</h1>

          <nav className="flex items-center gap-4">
            {user ? (
              <>
                <span className="text-sm font-bold ">
                  {user.displayName || user.email}
                </span>

                <button
                  onClick={handleLogout}
                  className="text-red-500 font-bold hover:underline"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login">Sign in</NavLink>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="p-4 overflow-x-hidden overflow-y-hidden">
        <Outlet />
      </main>
    </div>
  );
}
