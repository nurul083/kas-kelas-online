import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../../services/authService";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if (!email || !password) {
      alert("Email dan Password harus diisi.");
      return;
    }

    try {
      setLoading(true);

      await login(email, password);

      navigate("/dashboard");

    } catch (error) {
      console.error(error);

      alert("Email atau Password salah.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">

      <div className="bg-white shadow-xl rounded-2xl w-full max-w-md p-8">

        <h1 className="text-3xl font-bold text-center text-blue-600">
          Kas Kelas Online
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Silakan login
        </p>

        <div className="mt-8">
          <label className="block mb-2 font-medium">
            Email
          </label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mt-5">
          <label className="block mb-2 font-medium">
            Password
          </label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-3 font-semibold transition disabled:bg-gray-400"
        >
          {loading ? "Sedang Login..." : "LOGIN"}
        </button>

      </div>

    </div>
  );
}

export default Login;