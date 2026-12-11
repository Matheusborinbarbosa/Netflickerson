import { ArrowUpRight } from "lucide-react";
function MovieCard({ filme, onSelectMovie, index = 0 }) {
  return <button type="button" className="sports-card" onClick={() => onSelectMovie(filme)} aria-label={`Ver destaque: ${filme.titulo}`}>
    <div className="sports-card-image"><img src={filme.imagem} alt={filme.titulo} loading="lazy"/><span className="card-number">0{index + 1}</span><span className="card-open"><ArrowUpRight size={18}/></span></div>
    <div className="sports-card-copy"><span className="card-category">{filme.genero}</span><h3>{filme.titulo}</h3><p>{filme.destaque}</p></div>
  </button>;
}
export default MovieCard;
