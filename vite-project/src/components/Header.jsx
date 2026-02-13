import React, { Component } from "react";
import "./Header.css";
import { Link } from "react-router-dom";

export default class Header extends Component {
  render() {
    return (
      <header>
        <nav>
          <ul class = "flex flex-wrap gap-4 justify-center p-8">
            <li class="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-105">
              <Link to={"/"}>Home</Link>
            </li>
            <li class="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-105">
              <Link to={"/about"}>About</Link>
            </li>
            <li class="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-105">
              <Link to={"/login"}>Sign in</Link>
            </li>
            <li class="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-105">
              <Link to={"register"}>Register</Link>
            </li>
          </ul>
        </nav>
      </header>
    );
  }
}
