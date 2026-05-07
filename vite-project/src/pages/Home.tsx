import React, { Component } from "react";
import { Text } from "../components/Text";

interface Artwork {
  id: number;
  title: string;
  description: string;
  image: string;
}

export default class Home extends Component {
  state = {
    selectedArt: null as Artwork | null
  };
  artworks: Artwork[] = [
    {
      id: 1,
      title: "Кратос и Атрей",
      description: "Отец и сын в начале своего пути",
      image: "/gow.jpg"
    },
    {
      id: 2,
      title: "Муспельхейм",
      description: "Горнило испытаний и вымерший мир",
      image: "/gow2.jpg"
    },
    {
      id: 3,
      title: "Левиафан",
      description: "Топор, выкованный братьями-кузнецами специально для Кратоса",
      image: "/gow3.jpg"
    },
    {
      id: 4,
      title: "Клинки Хаоса",
      description: "Оружие с родины Кратоса, погубившее не мало богов",
      image: "/gow4.jpg"
    },
    {
      id: 5,
      title: "Фрейя",
      description: "Ведьма из леса, хранящая древние тайны Ванахейма",
      image: "/gow5.jpg"
    },
    {
      id: 6,
      title: "Тор",
      description: "Бог грома, несущий молнию и разрушение",
      image: "/gow6.jpg"
    }
  ];

  openModal = (art: Artwork) => {
    this.setState({ selectedArt: art });
  };

  closeModal = () => {
    this.setState({ selectedArt: null });
  };

  render() {
    const { selectedArt } = this.state;

    return (
      <div className="min-h-screen py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <div className="text-runic-gold text-5xl mb-3">ᚷᛟᛞ ᛟᚠ ᚹᚨᚱ</div>
            <Text size="large" color="gold" text="Галерея"/>
            <div className="w-24 h-0.5 bg-runic-gold/50 mx-auto mt-4" />
            <p className="text-nordic-text-secondary mt-4 max-w-2xl mx-auto">
              Официальны работы релиза игры
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {this.artworks.map((art) => (
              <div
                key={art.id}
                onClick={() => this.openModal(art)}
                className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-xl border border-runic-gold/30 bg-nordic-card/50 backdrop-blur-sm transition-all duration-300 hover:border-runic-gold hover:shadow-glow hover:scale-105">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={art.image}
                      alt={art.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"   
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-nordic-dark via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="p-4">
                    <h3 className="text-nordic-text font-bold text-lg tracking-wide">
                      {art.title}
                    </h3>
                    <p className="text-nordic-text-secondary text-sm mt-1">
                      {art.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <div className="inline-flex items-center gap-4 text-nordic-text-secondary/50 text-sm">
              <span>ᚱᚨᚷᚾᚨᚱᛟᚲ</span>
            </div>
          </div>
        </div>

   
      </div>
    );
  }
}