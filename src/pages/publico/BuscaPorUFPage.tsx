import { useParams } from "react-router";
import { noticias } from "../../data/noticias";
import NoticiaCard from "../../components/noticias/NoticiaCard";

export default function BuscaPorUFPage() {
  const { sigla } = useParams();
  
  // Filtra as notícias pela UF (convertendo para maiúsculo para garantir)
  const noticiasFiltradas = noticias.filter(
    n => n.publicada && n.uf.toUpperCase() === sigla?.toUpperCase()
  );

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 20px" }}>
      <h2 style={{ color: "#d4af37", borderLeft: "4px solid #b32424", paddingLeft: "15px", marginBottom: "30px", textTransform: "uppercase" }}>
        Relatórios em: {sigla?.toUpperCase()}
      </h2>

      {noticiasFiltradas.length > 0 ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
          {noticiasFiltradas.map(n => (
            <NoticiaCard key={n.id} noticia={n} />
          ))}
        </div>
      ) : (
        <p style={{ color: "#666", fontSize: "18px" }}>Nenhum incidente registrado nesta região da Membrana.</p>
      )}
    </div>
  );
}