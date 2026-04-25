import { Link } from "react-router";
import AdminSidebar from "../../components/layout/AdminSidebar";

export default function CrudTagsPage() {
  const tags = [
    { id: 1, nome: "Paranormal", slug: "paranormal", qtd: 12, cor: "#b32424" },
    { id: 2, nome: "Ritual", slug: "ritual", qtd: 5, cor: "#d4af37" },
    { id: 3, nome: "Investigação", slug: "investigacao", qtd: 8, cor: "#333" },
  ];

  return (
    <div style={{ display: "flex", backgroundColor: "#0a0a0a", minHeight: "100vh" }}>
      <AdminSidebar />
      
      <main style={{ marginLeft: "240px", padding: "40px", width: "100%" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
          <h1 style={{ color: "#d4af37", textTransform: "uppercase" }}>Gerenciar Tags</h1>
          <Link to="/admin/tags/nova" style={{ 
            backgroundColor: "#b32424", color: "white", padding: "10px 20px", 
            textDecoration: "none", fontWeight: "bold" 
          }}>
            + NOVA TAG
          </Link>
        </div>

        <table style={{ width: "100%", borderCollapse: "collapse", color: "#e0e0e0", backgroundColor: "#171415" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid #b32424", textAlign: "left" }}>
              <th style={{ padding: "15px" }}>ID</th>
              <th style={{ padding: "15px" }}>NOME (BADGE)</th>
              <th style={{ padding: "15px" }}>SLUG</th>
              <th style={{ padding: "15px" }}>NOTÍCIAS</th>
              <th style={{ padding: "15px" }}>AÇÕES</th>
            </tr>
          </thead>
          <tbody>
            {tags.map(t => (
              <tr key={t.id} style={{ borderBottom: "1px solid #333" }}>
                <td style={{ padding: "15px" }}>{t.id}</td>
                <td style={{ padding: "15px" }}>
                  {/* TagBadge visual solicitado no PDF 5.24 */}
                  <span style={{ 
                    backgroundColor: t.cor, padding: "4px 10px", borderRadius: "12px", 
                    fontSize: "12px", fontWeight: "bold", border: "1px solid #d4af37" 
                  }}>
                    {t.nome.toUpperCase()}
                  </span>
                </td>
                <td style={{ padding: "15px", color: "#a8a8a8" }}>{t.slug}</td>
                <td style={{ padding: "15px" }}>{t.qtd}</td>
                <td style={{ padding: "15px" }}>
                  <Link to={`/admin/tags/${t.id}/editar`} style={{ color: "#d4af37", marginRight: "15px", textDecoration: "none" }}>EDITAR</Link>
                  <button style={{ background: "none", border: "none", color: "#b32424", cursor: "pointer" }}>EXCLUIR</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
}