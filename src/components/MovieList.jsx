import { useRef } from "react";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import MovieCard from "./MovieCard";
import "./Movielist.css";

function MovieList({ filmes, onSelectMovie }) {
  const categorias = [
    { id: "futebol", titulo: "Futebol", subtitulo: "A emoção dentro das quatro linhas", filtro: ["Futebol"] },
    { id: "automobilismo", titulo: "Automobilismo", subtitulo: "Velocidade, estratégia e adrenalina", filtro: ["Automobilismo"] },
    { id: "basquete", titulo: "Basquete", subtitulo: "Os grandes momentos das quadras", filtro: ["Basquete"] },
  ];
  const refs = useRef({});
  function moverLista(id, direcao) {
    refs.current[id]?.scrollBy({ left: direcao * 310, behavior: "smooth" });
  }
  const destaques = [...filmes];
  return <main className="sports-content" id="em-alta">
    <section className="sports-section trending-section">
      <div className="section-heading"><div><span className="section-eyebrow">NÃO PERCA</span><h2>Em alta <span>na Boro</span></h2><p>Os conteúdos que estão movimentando o esporte.</p></div><span className="section-index">01 / DESTAQUES</span></div>
      <div className="sports-carousel-wrap"><button className="carousel-arrow left" onClick={() => moverLista("trending", -1)} aria-label="Voltar destaques"><ChevronLeft/></button><div className="sports-cards" ref={(el) => { refs.current.trending = el; }}>
        {destaques.map((item, index) => <MovieCard key={item.id} filme={item} index={index} onSelectMovie={onSelectMovie}/>) }
      </div><button className="carousel-arrow right" onClick={() => moverLista("trending", 1)} aria-label="Avançar destaques"><ChevronRight/></button></div>
    </section>
    {categorias.map((categoria, index) => {
      const itens = filmes.filter((filme) => categoria.filtro.includes(filme.genero));
      if (!itens.length) return null;
      return <section className="sports-section category-section" id={categoria.id} key={categoria.id}>
        <div className="section-heading"><div><span className="section-eyebrow">MODALIDADE 0{index + 1}</span><h2>{categoria.titulo}</h2><p>{categoria.subtitulo}</p></div><span className="section-index">0{index + 2} / ESPORTES</span></div>
        <div className="sports-carousel-wrap"><button className="carousel-arrow left" onClick={() => moverLista(categoria.id, -1)} aria-label={`Voltar ${categoria.titulo}`}><ChevronLeft/></button><div className="sports-cards" ref={(el) => { refs.current[categoria.id] = el; }}>
          {itens.map((item, cardIndex) => <MovieCard key={item.id} filme={item} index={cardIndex} onSelectMovie={onSelectMovie}/>) }
        </div><button className="carousel-arrow right" onClick={() => moverLista(categoria.id, 1)} aria-label={`Avançar ${categoria.titulo}`}><ChevronRight/></button></div>
      </section>;
    })}
    <footer className="boro-footer"><div className="footer-brand">BORO <span>SPORTS</span></div><p>O esporte acontece aqui.</p><span className="footer-copy">© {new Date().getFullYear()} BORO SPORTS · TODOS OS DIREITOS RESERVADOS</span><ArrowUpRight size={18}/></footer>
  </main>;
}
export default MovieList;
