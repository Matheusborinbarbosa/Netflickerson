import { useState } from "react";
import { Play, Info, X, Trophy, CalendarDays, Tag } from "lucide-react";
import "./hero.css";

function Hero({ filme }) {
  const [failedVideoId, setFailedVideoId] = useState(null);
  const [playerAberto, setPlayerAberto] = useState(false);
  const [infoAberta, setInfoAberta] = useState(false);
  const videoDisponivel = filme.video && failedVideoId !== filme.id;
  function abrirPlayer() { if (filme.video) setPlayerAberto(true); }

  return <>
    <section className="boro-hero" id="inicio">
      {videoDisponivel ? <video key={`${filme.id}-${filme.video}`} className="hero-backdrop" src={filme.video} poster={filme.imagem} autoPlay muted loop playsInline preload="metadata" onError={() => setFailedVideoId(filme.id)} aria-hidden="true" /> : <img className="hero-backdrop" src={filme.imagem} alt="" aria-hidden="true" />}
      <div className="hero-overlay" />
      <div className="hero-content">
        <div className="hero-kicker"><span className="kicker-line" /> Boro Sports <span className="kicker-divider">/</span> Especial</div>
        <div className="hero-label"><Trophy size={14} /> DESTAQUE ESPORTIVO</div>
        <h1 className="hero-title">{filme.titulo}</h1>
        <div className="hero-metadata"><span><CalendarDays size={14}/>{filme.ano}</span><i /> <span><Tag size={14}/>{filme.genero}</span><i /> <span className="quality-tag">VÍDEO</span></div>
        <h2 className="hero-subtitle">{filme.destaque}</h2>
        <p className="hero-description">{filme.descrição}</p>
        <div className="hero-actions">
          <button className="play-button" onClick={abrirPlayer} disabled={!filme.video}><Play size={17} fill="currentColor" /> Assistir vídeo</button>
          <button className="more-button" onClick={() => setInfoAberta(true)}><Info size={18}/> Mais informações</button>
        </div>
        <div className="hero-footnote"><span className="footnote-dot"/> CONTEÚDO EM DESTAQUE NA BORO</div>
      </div>
      <div className="hero-side-mark">BS<span> / 01</span></div>
    </section>

    {infoAberta && <div className="boro-modal-backdrop" onClick={() => setInfoAberta(false)}>
      <section className="boro-info-modal" role="dialog" aria-modal="true" aria-labelledby="info-title" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={() => setInfoAberta(false)} aria-label="Fechar informações"><X size={22}/></button>
        <img className="info-image" src={filme.imagem} alt="" />
        <div className="info-copy"><div className="hero-label"><Trophy size={14}/> GUIA DO CONTEÚDO</div><h2 id="info-title">{filme.titulo}</h2><div className="info-meta">{filme.ano} <span>•</span> {filme.genero}</div><h3>{filme.destaque}</h3><p>{filme.descrição}</p><button className="play-button" onClick={() => { setInfoAberta(false); abrirPlayer(); }} disabled={!filme.video}><Play size={16} fill="currentColor"/> Assistir vídeo</button></div>
      </section>
    </div>}

    {playerAberto && <div className="player-modal" onClick={() => setPlayerAberto(false)}><div className="player-container" onClick={(e) => e.stopPropagation()}>
      <button className="player-close" onClick={() => setPlayerAberto(false)} aria-label="Fechar player"><X size={26}/></button>
      <video className="player-video" src={filme.video} poster={filme.imagem} controls autoPlay playsInline />
      <h2>{filme.titulo}</h2>
    </div></div>}
  </>;
}
export default Hero;
