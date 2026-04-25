import { useParams, useNavigate } from "react-router";
import { noticias } from "../../data/noticias";

export default function PublicarDespublicarPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const noticia = noticias.find(n => n.id === Number(id));

  if (!noticia) return <div style={{color: "white"}}>Relatório não encontrado.</div>;

  return (
    <div style={{ maxWidth: "800px", margin: "20px auto", backgroundColor: "#171415", border: "1px solid #3a2e32", padding: "30px" }}>
      {/* Banner de Status [cite: 241] */}
      <div style={{ backgroundColor: "#333", padding: "15px", marginBottom: "20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ color: "#ff9800", fontWeight: "bold" }}>STATUS: AGUARDANDO REVISÃO</span>
        <div style={{ display: "flex", gap: "10px" }}>
          <button onClick={() => navigate("/editor/painel")} style={{ backgroundColor: "#4caf50", color: "white", border: "none", padding: "8px 15px", cursor: "pointer" }}>APROVAR E PUBLICAR</button>
          <button onClick={() => navigate("/editor/painel")} style={{ backgroundColor: "#b32424", color: "white", border: "none", padding: "8px 15px", cursor: "pointer" }}>REJEITAR</button>
        </div>
      </div>

      <h1 style={{ color: "#d4af37", fontSize: "28px", textAlign: "center", lineHeight: "1.2",   marginBottom: "20px" }}>{noticia.titulo}</h1>
      <p style={{ color: "#a8a8a8", marginTop: "20px", lineHeight: "1.6" }}>{noticia.conteudo}</p>
    </div>
  );
}