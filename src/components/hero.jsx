
import { useState } from "react";
import { Play, Info, X } from "lucide-react";
import "./hero.css";

function Hero({ filme }) {
  const [failedVideoId, setFailedVideoId] = useState(null);
  const [playerAberto, setPlayerAberto] = useState(false);

  const videoDisponivel = filme.video && failedVideoId !== filme.id;

  function abrirPlayer() {
    if (filme.video) {
      setPlayerAberto(true);
    }
  }

  return (
    <>
      <section className="hero">
        {videoDisponivel ? (
          <video
            key={`${filme.id}-${filme.video}`}
            className="hero-backdrop"
            src={filme.video}
            poster={filme.imagem}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onError={() => setFailedVideoId(filme.id)}
            aria-hidden="true"
          />
        ) : (
          <img
            className="hero-backdrop"
            src={filme.imagem}
            alt=""
            aria-hidden="true"
          />
        )}

        <div className="hero-overlay" aria-hidden="true" />

        <div className="hero-content">
          <div className="netflix-series">
            <span className="netflix-n">Boro</span>
            <span className="netflix-s">Sportskjhvu</span>
          </div>

          <h1 id="movie-title" className="hero-title">
            {filme.titulo}
            <span className="play-triangle">▶</span>
          </h1>

          <div className="hero-metadata">
            <span className="match">97% Match</span>
            <span>{filme.ano}</span>
            <span className="tvma">{filme.classificacao}</span>
            <span>{filme.duração}</span>
            <span>{filme.genero}</span>
            <span className="hd">HD</span>
            <span className="hd">5.1</span>
          </div>

          <h2 className="hero-subtitle">{filme.destaque}</h2>

          <p className="hero-description">
            {filme.descrição}
          </p>

          <div className="hero-actions">
            <button
              className="play-button"
              onClick={abrirPlayer}
              disabled={!filme.video}
              
            >
              <Play size={19} fill="currentColor" />
              Reproduzir
            </button>

            <button className="more-button">
              <Info size={20} />
              Mais informações
            </button>
          </div>
        </div>
      </section>

      {playerAberto && (
        <div
          className="player-modal"
          onClick={() => setPlayerAberto(false)}
        >
          <div
            className="player-container"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="player-close"
              onClick={() => setPlayerAberto(false)}
              aria-label="Fechar player"
            >
              <X size={28} />
            </button>

            <video
              className="player-video"
              src={filme.video}
              poster={filme.imagem}
              controls
              autoPlay
              playsInline
            />
            
            <h2>{filme.titulo}</h2>
          </div>
        </div>
      )}
    </>
  );
}

export default Hero;
