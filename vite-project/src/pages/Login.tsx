import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { Text } from "../components/Text";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!email || !password) {
      setError("Заполните все поля");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("user", JSON.stringify(data));
        navigate("/");
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError("Ошибка сервера");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-nordic-card/80 backdrop-blur-sm border border-nordic-gold/30 rounded-xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <div className="text-nordic-gold text-4xl mb-2">ᛖᚾᛏᛖᚱ</div>
          <Text size="large" color="gold" text="Вход в чертоги"/>
          <div className="w-16 h-0.5 bg-nordic-gold/50 mx-auto mt-3" />
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-900/50 border border-red-700 rounded-lg text-red-300 text-sm text-center">
             {error}
          </div>
        )}

        <div className="space-y-5">
          <div>
            <label className="block text-nordic-text-secondary text-sm mb-2 tracking-wide">
              Электронная почта
            </label>
            <Input
              color="primary"
              size="middle"
              placeholder="admin@mail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-nordic-text-secondary text-sm mb-2 tracking-wide">
              Пароль
            </label>
            <Input
              color="primary"
              size="middle"
              type="password"
              placeholder="•••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Button
            color="primary"
            size="middle"
            title="Войти"
            onClick={handleLogin}
            fullWidth
          />
        </div>

        <div className="mt-6 text-center">
          <Text size="small" color="secondary" text="Нет аккаунта?" />
          <button
            onClick={() => navigate("/register")}
            className="text-nordic-gold hover:text-nordic-gold-light transition-colors ml-2"
          >
            Регистрация
          </button>
        </div>
        <div className="mt-8 p-3 bg-nordic-dark/50 border border-nordic-gold/20 rounded-lg">
          <p className="text-nordic-text-secondary/60 text-xs text-center">
            ᚢ Тестовые данные для входа:
          </p>
          <p className="text-nordic-text-secondary/40 text-xs text-center mt-1">
            admin@mail.com / 123 | gnome@mail.com / 123
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;