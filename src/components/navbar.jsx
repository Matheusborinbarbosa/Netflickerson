import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import logo from "../assets/borosports.png";
import "./navbar.css";

function Navbar() {
  const [aberto, setAberto] = useState(false);
  const [menuMobile, setMenuMobile] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [perfil, setPerfil] = useState({
    nome: "Flamengo Prime",
    imagem: "https://i.pinimg.com/564x/5b/50/e7/5b50e75d07c726d36f397f6359098f58.jpg",
  });
  const perfis = [
    { nome: "Flamengo Prime", imagem: "https://i.pinimg.com/564x/5b/50/e7/5b50e75d07c726d36f397f6359098f58.jpg" },
    { nome: "José", imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTx2D6sCXleGxQ-64l7JUkd_HLC8szG8TjpLh57e4mOSQ&s=10" },
  ];
  const links = [
    ["Início", "inicio"], ["Futebol", "futebol"],
    ["Automobilismo", "automobilismo"], ["Basquete", "basquete"], ["Em alta", "em-alta"],
  ];

  function selecionarPerfil(novoPerfil) { setPerfil(novoPerfil); setAberto(false); }
  function handleLogout() { logout(); navigate("/login", { replace: true }); }
  function irPara(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuMobile(false);
  }

  return (
    <header className="boro-header">
      <a className="boro-brand" href="#inicio" onClick={(e) => { e.preventDefault(); irPara("inicio"); }} aria-label="Boro Sports - início">
        <img className="img-logo" src={logo} alt="Boro Sports" />
      </a>
      <button className="mobile-menu-toggle" onClick={() => setMenuMobile(!menuMobile)} aria-label={menuMobile ? "Fechar menu" : "Abrir menu"}>
        {menuMobile ? <X size={23} /> : <Menu size={23} />}
      </button>
      <nav className={`boro-nav ${menuMobile ? "is-open" : ""}`} aria-label="Navegação principal">
        {links.map(([label, id], index) => (
          <button key={id} className={index === 0 ? "nav-link active" : "nav-link"} onClick={() => irPara(id)}>{label}</button>
        ))}
      </nav>
      <div className="perfil-container">
        <button className="perfil-button" onClick={() => setAberto(!aberto)} aria-expanded={aberto} aria-label="Abrir menu do perfil">
          <img className="img-perfil" src={perfil.imagem} alt="" />
          <ChevronDown size={15} className={aberto ? "chevron rotated" : "chevron"} />
        </button>
        {aberto && <div className="menu-perfis">
          <div className="profile-menu-title">Trocar perfil</div>
          {perfis.map((item) => <button className="perfil-opcao" key={item.nome} onClick={() => selecionarPerfil(item)}>
            <img src={item.imagem} alt="" /><span>{item.nome}</span>
          </button>)}
          <button className="logout-button" onClick={handleLogout}>Sair da conta</button>
        </div>}
      </div>
    </header>
  );
}
export default Navbar;
