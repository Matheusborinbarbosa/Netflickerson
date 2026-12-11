
import { useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useAuth } from "./context/AuthContext.jsx";
import Navbar from "./components/navbar";
import MovieList from "./components/MovieList";
import Login from "./pages/login";
import Register from "./pages/register";
import Hero from "./components/hero";
import clubIntro from "./assets/YTSave.to_YouTube_Media_LRD3IEyZGYI_FIFA-Club-World-Cup-2025-Official-Intro_001_1080p.mp4";
import libertadoresIntro from "./assets/YTSave.to_YouTube_Media_ySHLzDVdif4_Intro-Copa-Conmebol-Libertadores-2026_001_1080p.mp4";
import f1Intro from "./assets/YTSave.to_YouTube_Media_Sks_fMr2Yss_New-2026-F1-Opening-Titles_001_1080p.mp4";
import nbaIntro from "./assets/YTSave.to_YouTube_Media_Zn6kiimEsYc_Chicago-Bulls-Introduction-1997-NBA-Finals-Game-6_001_480p.mp4";
import wecIntro from "./assets/YTSave.to_YouTube_Media_rOV0OiwgkPY_New-TV-Intro-For-The-2024-Season-I-Qatar-Airways-Qatar-1812-KM-I-FIA-WEC_001_1080p.mp4";

function HomePage() {

  const filmes= [
    {
      id: 1,
      titulo: "Copa do mundo de clubes",
      ano: 2025,
      genero: "Futebol",
      duração:"",
      classificacao: "",
      destaque:"Quem ganhara o titulo de campeão dos campeões?",
      descrição:"Times de todo o mundo disputam o campeonato para saber qual sera o campeão do mundo",
      imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6506TQ6g-rNMaZRvJTqudrsRwB5z2APyHgAyIQGEtVg&s=10",
      video: clubIntro

    },
    {
      id: 2,
      titulo: "Copa Libertadores da America",
      ano: 2026,
      genero: "Futebol",
      duração:"",
      classificacao: "",
      destaque:"Quem sera o libertador da america?",
      descrição:"Times sul-americanos se enfrentam em uma copa historica em busca da gloria eterna",
      imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIsamz2b29kEOQEYIJoZqcrgv1GCADhYgXn9lHlROFTw&s",
      video: libertadoresIntro
    },
    {
      id: 3,
      titulo: "Formula 1",
      ano: 2026,
      genero: "Automobilismo",
      duração:"",
      classificacao: "",
      destaque:"Uma pista, 22 pilotos, um trofeu.",
      descrição:"20 pessoas, 22 pistas, apenas um campeão",
      imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5MdQMzSFdA_yBYuJ56I5hyjcHBBfmY9-2YZca4xgopA&s=10",
      video: f1Intro
    },
    {
      id: 4,
      titulo: "NBA",
      ano: 2026,
      genero: "Basquete",
      duração:"",
      classificacao: "",
      destaque:"LE BRON PRIMEEEE.",
      descrição:"A NBA é o campeonato de basquete mais importante do mundo e é você que vai ver o campeão!",
      imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlNPrO4YAeqk9AC0xGpLw49ZRrDwAStT-d5h9evazG6w&s=10",
      video: nbaIntro
    },
    {
      id: 5,
      titulo: "World Endurance Championship",
      ano: 2024,
      genero: "Automobilismo",
      duração:"",
      classificacao: "",
      destaque:"Por trás da perfeição existe um segredo",
      descrição:"sla assite os cara correr ai.",
      imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyhj1_XH3TIYKQnJmqSljIGE-k-naa2yfOD2hIOt3t_g&s=10",
      video: wecIntro
    }
  ];

  //Guarda o filme atualmente selecionado 

  const [filmesSelecionado, setFilmeSelecionado] = useState(filmes[0]);

  return (
    <>
      <Navbar />
      <Hero filme={filmesSelecionado} />
      <MovieList filmes={filmes} onSelectMovie={setFilmeSelecionado} />
    </>
  );
}

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/cadastro" element={<Register />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <HomePage />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
