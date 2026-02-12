// src/pages/About.jsx
import React from 'react';
import { Award, Leaf, Users, Heart } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "Naturel & Pur",
      description: "Des ingrédients 100% naturels, sans parabènes ni silicones"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Qualité Premium",
      description: "Formulations testées et certifiées par des dermatologues"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Communauté",
      description: "Rejoignez notre communauté de passionnés de beauté naturelle"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Éthique & Responsable",
      description: "Emballages recyclables et commerce équitable"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-b from-white to-red-50 py-20">
        <div className="container-custom text-center">
          <h1 className="text-5xl lg:text-6xl font-serif font-bold text-gray-900 mb-6">
            Notre Histoire
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Depuis 2010, nous créons des soins innovants qui allient 
            tradition et science pour révéler la beauté naturelle de chaque peau.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">
              Nos Valeurs
            </h2>
            <p className="text-gray-600 text-lg">
              Ce qui nous guide au quotidien
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-6">
                <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <div className="text-primary">
                    {value.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">
              Notre Équipe
            </h2>
            <p className="text-gray-600 text-lg">
              Des experts passionnés par la beauté naturelle
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Sophie Martin", role: "Fondatrice & Directrice", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400" },
              { name: "Thomas Leroy", role: "Responsable R&D", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400" },
              { name: "Emma Dubois", role: "Experte Cosmétique", image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400" }
            ].map((member, index) => (
              <div key={index} className="text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-48 h-48 rounded-full object-cover mx-auto mb-6"
                />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {member.name}
                </h3>
                <p className="text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;