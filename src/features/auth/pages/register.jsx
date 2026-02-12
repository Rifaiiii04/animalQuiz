import { useEffect, useState } from "react";
import { loginWithGoogle, registerWithEmail } from "../services/authService";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Google from "../../../assets/google.png";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      navigate("/", { replace: true });
    }
  }, [user, navigate]);

  const handleRegister = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);

    try {
      await registerWithEmail(email, password);
      alert("Register Sukses");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleRegist = async () => {
    if (loading) return;
    setLoading(true);

    try {
      await loginWithGoogle();
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="h-full w-105 p-5 rounded-md flex-col flex items-center justify-center bg-white/20 backdrop-blur-md">
        <h1 className="text-xl md:text-2xl font-semibold text-neutral-700">
          Selamat Datang di Animal Quiz
        </h1>
        <form onSubmit={handleRegister} className="p-6 rounded w-full">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="email@example.com"
            className="w-full mb-3 p-2 border border-black/20 rounded-lg"
            onChange={(e) => setEmail(e.target.value)}
          />
          <label htmlFor="pw">Password</label>
          <input
            id="pw"
            type="password"
            className="w-full mb-3 p-2 border border-black/20 rounded-lg"
            placeholder="********"
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            disabled={loading}
            className={`w-full  rounded-md text-white py-2 mb-2 ${loading ? "cursor-not-allowed bg-neutral-400" : "bg-neutral-800"}`}
          >
            {loading ? "Loading..." : "Register"}
          </button>
          <span className="text-center flex items-center justify-center mb-2">
            -atau-
          </span>
          <button
            type="button"
            onClick={handleGoogleRegist}
            disabled={loading}
            className="w-full rounded-md flex items-center gap-2 justify-center bg-white py-2"
          >
            <img src={Google} alt="Google" className="w-8" />
            {"  "}
            {loading ? "Loading..." : "Login dengan Google"}
          </button>
        </form>
        <p className="mt-5">
          Sudah Punya Akun ?{" "}
          <Link className="text-blue-500 font-bold" to="/login">
            Login Sekarang
          </Link>
        </p>
      </div>
    </>
  );
}
