import { useParams } from "react-router";
import { noticias } from "../../data/noticias";
import NoticiaCard from "../../components/noticias/NoticiaCard";

export default function BuscaPorCidadePage() {
  const { id } = useParams();
  
  const noticiasFiltradas = noticias.filter(
    n => n.publicada && n.cidadeId === Number(id)
  );

  return (
    <div style={{ maxWidth: "1200px", margin: "40px auto", padding: "0 20px" }}>
      <h2 style={{ color: "#d4af37", borderLeft: "4px solid #b32424", paddingLeft: "15px", marginBottom: "30px" }}>
        RELATÓRIOS DA LOCALIDADE #{id}
      </h2>

      {noticiasFiltradas.length > 0 ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
          {noticiasFiltradas.map(n => <NoticiaCard key={n.id} noticia={n} />)}
        </div>
      ) : (
        <p style={{ color: "#666" }}>Nenhum incidente registrado nesta cidade.</p>
      )}
    </div>
  );
}