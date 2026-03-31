import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Image from "../Sounds/auth_normal_c.png";

export default function AuthPage() {
  const { metod } = useParams();
  const navigate = useNavigate();

  const isLogin = metod === "login";

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isLogin) {
      console.log("LOGIN:", form);
    } else {
      console.log("REGISTER:", form);
    }
  };

  // invalid route fix
  if (metod !== "login" && metod !== "register") {
    navigate("/Auth/login");
  }

  return (
    <div className="min-h-screen flex items-center justify-center select-none bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="flex flex-col md:flex-row bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl overflow-hidden w-[900px]">

        {/* IMAGE */}
        <div className="hidden md:block w-1/2">
          <img
            src={Image}
            alt="auth"
            className="w-full h-full object-cover"
          />
        </div>

        {/* FORM */}
        <div className="w-full md:w-1/2 p-8">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            {isLogin ? "Giriş Yap" : "Kayıt Ol"}
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            {/* register ise username */}
            {!isLogin && (
              <input
                type="text"
                name="username"
                placeholder="Kullanıcı adı"
                value={form.username}
                onChange={handleChange}
                tv-focus={true}
                className="p-3 rounded-lg bg-white/90 focus:outline-none focus:ring-2 focus:ring-pink-500"
              />
            )}

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              tv-focus={true}
              className="p-3 rounded-lg bg-white/90 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />

            <input
              type="password"
              name="password"
              placeholder="Şifre"
              value={form.password}
              onChange={handleChange}
              tv-focus={true}
              className="p-3 rounded-lg bg-white/90 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />

            <button
              type="submit"
              tv-focus={true}
              className="bg-pink-500 hover:bg-pink-600 transition-all text-white font-bold p-3 rounded-lg"
            >
              {isLogin ? "Giriş Yap" : "Kayıt Ol"}
            </button>
          </form>

          <p className="text-gray-300 text-sm text-center mt-4">
            {isLogin ? "Hesabın yok mu?" : "Zaten hesabın var mı?"}{" "}
            <span
              tv-focus={true}
              onClick={() =>
                navigate(isLogin ? "/Auth/register" : "/Auth/login")
              }
              className="text-pink-400 cursor-pointer hover:underline"
            >
              {isLogin ? "Kayıt Ol" : "Giriş Yap"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}