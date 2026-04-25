import { Link } from "react-router";
import { noticias } from "../../data/noticias";

export default function AutorNoticiasPage() {
  // Simulando o ID do autor logado como 6
  const minhasNoticias = noticias.filter(n => n.autorId === 6);

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
        <h1 style={{ color: "#d4af37", textTransform: "uppercase", letterSpacing: "2px" }}>Meus Relatórios</h1>
        <Link to="/autor/noticias/nova" style={{ 
          backgroundColor: "#b32424", color: "white", padding: "10px 20px", 
          textDecoration: "none", fontWeight: "bold", borderRadius: "2px", border: "1px solid #d4af37" 
        }}>
          + NOVO RELATÓRIO
        </Link>
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse", color: "#e0e0e0" }}>
        <thead>
          <tr style={{ borderBottom: "2px solid #b32424", textAlign: "left" }}>
            <th style={{ padding: "15px", color: "#d4af37" }}>TÍTULO</th>
            <th style={{ padding: "15px", color: "#d4af37" }}>STATUS</th>
            <th style={{ padding: "15px", color: "#d4af37" }}>DATA</th>
            <th style={{ padding: "15px", color: "#d4af37" }}>AÇÕES</th>
          </tr>
        </thead>
        <tbody>
          {minhasNoticias.map(n => (
            <tr key={n.id} style={{ borderBottom: "1px solid #3a2e32", backgroundColor: "#171415" }}>
              <td style={{ padding: "15px" }}>{n.titulo}</td>
              <td style={{ padding: "15px" }}>
                <span style={{ 
                  color: n.publicada ? "#4caf50" : "#ff9800", 
                  fontSize: "12px", fontWeight: "bold", textTransform: "uppercase" 
                }}>
                  {n.publicada ? "Publicado" : "Rascunho"}
                </span>
              </td>
              <td style={{ padding: "15px", fontSize: "14px" }}>{new Date(n.criadoEm).toLocaleDateString()}</td>
              <td style={{ padding: "15px" }}>
                <button style={{ background: "none", border: "none", color: "#d4af37", cursor: "pointer", marginRight: "10px" }}>Editar</button>
                <button style={{ background: "none", border: "none", color: "#b32424", cursor: "pointer" }}>Apagar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}