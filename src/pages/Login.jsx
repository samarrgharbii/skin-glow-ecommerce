// src/pages/Login.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/common/Button";
import Card from "../components/common/Card";
// import { useAuth } from "../contexts/AuthContext"; // ❌ SUPPRIMER

const Login = ({ loginUser }) => { // ✅ Ajouter loginUser en prop
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  // const { login } = useAuth(); // ❌ SUPPRIMER

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Simulation de connexion (sans backend)
      // Pour la démo, accepter n'importe quel email/password non vide
      if (formData.email && formData.password) {
        const userData = {
          id: 1,
          name: formData.email.split('@')[0], // Utiliser partie avant @ comme nom
          email: formData.email,
          isDemo: true,
        };
        
        // Sauvegarder dans localStorage
        localStorage.setItem('skinGlowUser', JSON.stringify(userData));
        
        // Appeler la fonction loginUser passée en prop
        if (loginUser) {
          loginUser(userData);
        }
        
        alert("Connexion réussie ! (Mode démo)");
        navigate("/profile");
      } else {
        alert("Veuillez remplir tous les champs");
      }
    } catch (error) {
      alert("Erreur : " + error.message);
    } finally {
      setLoading(false);
    }
  };

  // Connexion rapide avec compte de démo
  const handleDemoLogin = () => {
    const demoUser = {
      id: 99,
      name: "Utilisateur Démo",
      email: "demo@skin-glow.com",
      isDemo: true,
    };
    
    localStorage.setItem('skinGlowUser', JSON.stringify(demoUser));
    if (loginUser) loginUser(demoUser);
    alert("Connexion avec compte démo !");
    navigate("/profile");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <div className="max-w-md w-full">
        <Card className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              Connexion
            </h2>
            <p className="mt-2 text-gray-600">
              Accédez à votre compte SkinGlow
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Adresse email
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="votre@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Mot de passe
              </label>
              <input
                type="password"
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="••••••••"
              />
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={loading}
            >
              {loading ? "Connexion..." : "Se connecter"}
            </Button>
            
            {/* Bouton connexion démo */}
            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={handleDemoLogin}
            >
              🚀 Connexion rapide (Démo)
            </Button>
          </form>

          <div className="mt-6 text-center space-y-4">
            <p className="text-sm text-gray-600">
              Pas encore de compte ?{" "}
              <Link
                to="/register"
                className="font-medium text-blue-600 hover:text-blue-500"
              >
                S'inscrire
              </Link>
            </p>
            
            {/* Informations démo */}
            <div className="p-3 bg-gray-100 border border-gray-200 rounded-md">
              <p className="text-sm text-gray-700">
                <strong>🔐 Mode démo :</strong> Entrez n'importe quel email et mot de passe.
                Les données sont stockées localement dans votre navigateur.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Login;