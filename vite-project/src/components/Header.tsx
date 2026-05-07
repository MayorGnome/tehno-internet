import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

interface UserType {
  name: string;
  email: string;
  role: string;
}

const Header = () => {
  const [user, setUser] = useState<UserType | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <header className="border-b border-nordic-gold/30 bg-nordic-dark/80 backdrop-blur-sm sticky top-0 z-50">
      <nav className="container mx-auto px-6 py-4">
        <ul className="flex flex-wrap gap-6 justify-center items-center">
          <li>
            <Link to="/" className="text-nordic-gold font-bold uppercase tracking-wider hover:text-nordic-gold-light transition-colors">
              Галерея
            </Link>
          </li>
          <li>
            <Link to="/about" className="text-nordic-gold font-bold uppercase tracking-wider hover:text-nordic-gold-light transition-colors">
              Задания
            </Link>
          </li>
          
          {!user ? (
            <>
              <li>
                <Link to="/login" className="text-nordic-gold font-bold uppercase tracking-wider hover:text-nordic-gold-light transition-colors">
                  Вход
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-nordic-gold font-bold uppercase tracking-wider hover:text-nordic-gold-light transition-colors">
                  Регистрация
                </Link>
              </li>
            </>
          ) : (
            <>
              <li className="text-nordic-gold font-bold uppercase tracking-wider hover:text-nordic-gold-light transition-colors">
                {user.name} ({user.role})
              </li>
              <li>
                <button onClick={handleLogout} className="text-nordic-gold font-bold uppercase tracking-wider hover:text-nordic-gold-light transition-colors">
                  Выйти
                </button>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
};

export default Header;