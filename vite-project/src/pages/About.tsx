import React, { Component } from "react";
import { TodoList } from "../components/TodoList";
import { Text } from "../components/Text";

export default class About extends Component {
  render() {
    return (
      <div className="min-h-screen py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <div className="text-runic-gold text-5xl mb-3">ᚱᚨᚷᚾᚨᚱᛟᚲ</div>
            <Text size="large" color="gold" text="ᚹᚺᚨᛏ ᚹᛖ ᚾᛖᛖᛞ ᛏᛟ ᛞᛟ"/>
            <div className="w-24 h-0.5 bg-runic-gold/50 mx-auto mt-4" />
          </div>

          <div className="mb-12 group">
            <div className="relative overflow-hidden rounded-xl border border-runic-gold/30 shadow-2xl hover:shadow-glow transition-all duration-500">
              <img 
                src="/gow.jpg" 
                alt="God of War - Кратос и Атрей" 
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-nordic-dark/80 via-transparent to-transparent" />
        
            </div>
          </div>

          <div className="text-center mb-12">
            <Text size="middle" color="primary" text="Очень большой текст" />
            <p className="text-nordic-text-secondary mt-3 max-w-2xl mx-auto">
              Пойдет наверно
            </p>
          </div>
          <div className="bg-nordic-card/50 backdrop-blur-sm rounded-xl border border-runic-gold/20 p-6">
            <TodoList />
          </div>
        </div>
      </div>
    );
  }
}