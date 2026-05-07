import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { Text } from "../components/Text";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    if (!name || !email || !password) {
      setError("Заполните все поля");
      return;
    }

    if (password !== confirmPassword) {
      setError("Пароли не совпадают");
      return;
    }

    if (password.length < 3) {
      setError("Пароль должен быть не менее 3 символов");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });

      const data = await res.json();

      if (res.ok) {
        alert("Регистрация успешна");
        navigate("/login");
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError("Ошибка сервера");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-8">
      <div className="max-w-md w-full bg-nordic-card/80 backdrop-blur-sm border border-nordic-gold/30 rounded-xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <div className="text-nordic-gold text-4xl mb-2">ᛃᛟᛁᚾ</div>
          <Text size="large" color="gold" text="Регистрация"/>
          <div className="w-16 h-0.5 bg-nordic-gold/50 mx-auto mt-3" />
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-900/50 border border-red-700 rounded-lg text-red-300 text-sm text-center">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-nordic-text-secondary text-sm mb-2 tracking-wide">
              Имя пользователя
            </label>
            <Input
              color="primary"
              size="middle"
              placeholder="Имя"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-nordic-text-secondary text-sm mb-2 tracking-wide">
              Электронная почта
            </label>
            <Input
              color="primary"
              size="middle"
              type="email"
              placeholder="example@mail.com"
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
              placeholder="минимум 3 символа"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-nordic-text-secondary text-sm mb-2 tracking-wide">
              Подтверждение пароля
            </label>
            <Input
              color="primary"
              size="middle"
              type="password"
              placeholder="повтори пароль"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <Button
            color="primary"
            size="middle"
            title="Зарегестрироваться"
            onClick={handleRegister}
            fullWidth
          />
        </div>

        <div className="mt-6 text-center">
          <Text size="small" color="secondary" text="Уже есть аккаунт?" />
          <button
            onClick={() => navigate("/login")}
            className="text-nordic-gold hover:text-nordic-gold-light transition-colors ml-2"
          >
            Вернуться в чертоги
          </button>
        </div>
        <div className="mt-8 p-3 bg-nordic-dark/50 border border-nordic-gold/20 rounded-lg">
          <p className="text-nordic-text-secondary/50 text-xs text-center">
            «ᚷᛟᛞ ᛟᚠ ᚹᚨᚱ» 
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;