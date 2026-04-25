import AdminSidebar from "../../components/layout/AdminSidebar";
import { noticias } from "../../data/noticias";

export default function CrudNoticiasPage() {
  return (
    <div style={{ display: "flex", backgroundColor: "#0a0a0a", minHeight: "100vh" }}>
      <AdminSidebar />
      <main style={{ marginLeft: "240px", padding: "50px", width: "calc(100% - 240px)" }}>
        <h1 style={{ color: "#d4af37", marginBottom: "30px", textTransform: "uppercase" }}>Dossiê Geral de Notícias</h1>
        
        <table style={{ width: "100%", borderCollapse: "collapse", color: "#e0e0e0", backgroundColor: "#171415" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid #b32424", textAlign: "left" }}>
              <th style={{ padding: "15px" }}>TÍTULO</th>
              <th style={{ padding: "15px" }}>STATUS</th>
              <th style={{ padding: "15px" }}>AÇÕES</th>
            </tr>
          </thead>
          <tbody>
            {noticias.map(n => (
              <tr key={n.id} style={{ borderBottom: "1px solid #333" }}>
                <td style={{ padding: "15px" }}>{n.titulo}</td>
                <td style={{ padding: "15px" }}>{n.publicada ? "PUBLICADA" : "RASCUNHO"}</td>
                <td style={{ padding: "15px" }}>
                  <button style={{ color: "#d4af37", background: "none", border: "none", cursor: "pointer" }}>EDITAR</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
}