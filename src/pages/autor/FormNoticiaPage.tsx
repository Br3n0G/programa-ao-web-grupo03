import { Link, useNavigate } from "react-router";
import { noticias } from "../../data/noticias";

export default function AutorNoticiasPage() {
  const navigate = useNavigate();
  // Simulando o ID do autor logado (Joui Jouki)
  const autorIdLogado = 6; 
  const minhasNoticias = noticias.filter(n => n.autorId === autorIdLogado);

  return (
    <div style={{ maxWidth: "1100px", margin: "40px auto", padding: "0 20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
        <h1 style={{ color: "#d4af37", textTransform: "uppercase", letterSpacing: "2px" }}>Minhas Notícias</h1>
        <Link to="/autor/noticias/nova" style={{ 
          backgroundColor: "#b32424", color: "white", padding: "10px 25px", 
          textDecoration: "none", fontWeight: "bold", border: "1px solid #d4af37" 
        }}>
          + NOVA NOTÍCIA
        </Link>
      </div>

      {/* BARRA DE BUSCA E FILTRO  */}
      <div style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
        <input type="text" placeholder="Buscar relatório..." style={{ flex: 1, padding: "10px", backgroundColor: "#171415", border: "1px solid #333", color: "white" }} />
        <select style={{ padding: "10px", backgroundColor: "#171415", border: "1px solid #333", color: "white" }}>
          <option>Todas</option>
          <option>Publicadas</option>
          <option>Rascunhos</option>
        </select>
      </div>

      {minhasNoticias.length > 0 ? (
        <table style={{ width: "100%", borderCollapse: "collapse", color: "#e0e0e0", backgroundColor: "#171415" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid #b32424", textAlign: "left" }}>
              <th style={{ padding: "15px", color: "#d4af37" }}>TÍTULO</th>
              <th style={{ padding: "15px", color: "#d4af37" }}>STATUS</th>
              <th style={{ padding: "15px", color: "#d4af37" }}>DATA</th>
              <th style={{ padding: "15px", color: "#d4af37" }}>VISUALIZAÇÕES</th> 
              <th style={{ padding: "15px", color: "#d4af37" }}>AÇÕES</th>
            </tr>
          </thead>
          <tbody>
            {minhasNoticias.map(n => (
              <tr key={n.id} style={{ borderBottom: "1px solid #3a2e32" }}>
                <td style={{ padding: "15px" }}>{n.titulo}</td>
                <td style={{ padding: "15px" }}>
                  <span style={{ color: n.publicada ? "#4caf50" : "#ff9800", fontSize: "11px", fontWeight: "bold", textTransform: "uppercase" }}>
                    {n.publicada ? "Publicado" : "Rascunho"}
                  </span>
                </td>
                <td style={{ padding: "15px", fontSize: "13px" }}>{new Date(n.criadoEm).toLocaleDateString()}</td>
                <td style={{ padding: "15px" }}>{n.visualizacoes || 0}</td>
                <td style={{ padding: "15px", fontSize: "18px" }}>
                  <button title="Ver" onClick={() => navigate(`/noticia/${n.id}`)} style={{ background: "none", border: "none", cursor: "pointer", marginRight: "10px" }}>👁️</button>
                  <button title="Editar" onClick={() => navigate(`/autor/noticias/${n.id}/editar`)} style={{ background: "none", border: "none", cursor: "pointer", marginRight: "10px" }}>✏️</button>
                  <button title="Excluir" style={{ background: "none", border: "none", cursor: "pointer" }}>🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p style={{ color: "#666", textAlign: "center", marginTop: "50px" }}>Você ainda não escreveu nenhuma notícia. </p>
      )}
    </div>
  );
}