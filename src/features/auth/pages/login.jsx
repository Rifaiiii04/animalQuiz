import { useEffect, useState } from "react";
import { loginWithEmail, loginWithGoogle } from "../services/authService";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Google from "../../../assets/google.png";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setloading] = useState(false);

  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      navigate("/", { replace: true });
    }
  }, [user, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (loading) return;

    setloading(true);
    try {
      await loginWithEmail(email, password);
    } catch (err) {
      console.error(err);
    } finally {
      setloading(false);
    }
  };

  const handleGoogleLogin = async () => {
    if (loading) return;
    setloading(true);

    try {
      await loginWithGoogle();
      alert("Login Sukses");
    } catch (err) {
      alert(err.message);
    } finally {
      setloading(false);
    }
  };

  return (
    <>
      <div className="h-full w-105 p-5 rounded-md flex-col flex items-center justify-center bg-white/20 backdrop-blur-md">
        <h1 className="text-xl md:text-2xl font-semibold text-neutral-700">
          Selamat Datang di Animal Quiz
        </h1>
        <form onSubmit={handleLogin} className="p-6 rounded w-full">
          <label htmlFor="email">Email</label>
          <input
            className="w-full mb-3 p-2 border border-black/20 rounded-lg"
            type="email"
            placeholder="email@example.com"
            id="email"
            onChange={(e) => setEmail(e.target.value)}
          />
          <label htmlFor="pw">Password</label>
          <input
            className="w-full mb-3 p-2 border border-black/20 rounded-lg"
            id="pw"
            type="password"
            placeholder="*******"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            disabled={loading}
            className={`w-full  rounded-md text-white py-2 mb-2 ${loading ? "cursor-not-allowed bg-neutral-400" : "bg-neutral-800"}`}
          >
            {loading ? "Loading..." : "Login"}
          </button>
          <span className="text-center flex items-center justify-center mb-2">
            -atau-
          </span>
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full rounded-md flex items-center gap-2 justify-center bg-white py-2"
          >
            <img src={Google} alt="Google" className="w-8" />
            {"  "}
            {loading ? "Loading..." : "Login dengan Google"}
          </button>
        </form>
        <p className="mt-5">
          Belum Punya Akun ?{" "}
          <Link className="text-blue-500 font-bold" to="/register">
            Daftar Sekarang
          </Link>
        </p>
      </div>
    </>
  );
}
