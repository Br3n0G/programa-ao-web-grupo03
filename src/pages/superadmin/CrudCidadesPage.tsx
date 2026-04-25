import { Link } from "react-router";
import AdminSidebar from "../../components/layout/AdminSidebar";

export default function CrudCidadesPage() {
  // Dados simulados conforme o PDF sugere (item 307)
  const cidades = [
    { id: 1, nome: "Rio de Janeiro", uf: "RJ", qtdNoticias: 5 },
    { id: 2, nome: "São Paulo", uf: "SP", qtdNoticias: 8 },
    { id: 3, nome: "Paranapiacaba", uf: "SP", qtdNoticias: 3 },
  ];

  return (
    <div style={{ display: "flex", backgroundColor: "#0a0a0a", minHeight: "100vh" }}>
      <AdminSidebar />
      
      <main style={{ marginLeft: "240px", padding: "40px", width: "100%" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
          <h1 style={{ color: "#d4af37", textTransform: "uppercase" }}>Gerenciar Cidades</h1>
          <Link to="/admin/cidades/nova" style={{ 
            backgroundColor: "#b32424", color: "white", padding: "10px 20px", 
            textDecoration: "none", fontWeight: "bold", border: "1px solid #d4af37" 
          }}>
            + NOVA CIDADE
          </Link>
        </div>

        {/* Filtros solicitados no PDF 5.22 */}
        <div style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
          <input type="text" placeholder="Buscar cidade..." style={{ padding: "10px", backgroundColor: "#171415", border: "1px solid #333", color: "white", flex: 1 }} />
          <select style={{ padding: "10px", backgroundColor: "#171415", border: "1px solid #333", color: "white" }}>
            <option>Filtrar por UF</option>
            <option>SP</option>
            <option>RJ</option>
          </select>
        </div>

        <table style={{ width: "100%", borderCollapse: "collapse", color: "#e0e0e0", backgroundColor: "#171415" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid #b32424", textAlign: "left" }}>
              <th style={{ padding: "15px" }}>ID</th>
              <th style={{ padding: "15px" }}>NOME</th>
              <th style={{ padding: "15px" }}>UF</th>
              <th style={{ padding: "15px" }}>NOTÍCIAS</th>
              <th style={{ padding: "15px" }}>AÇÕES</th>
            </tr>
          </thead>
          <tbody>
            {cidades.map(c => (
              <tr key={c.id} style={{ borderBottom: "1px solid #333" }}>
                <td style={{ padding: "15px" }}>{c.id}</td>
                <td style={{ padding: "15px" }}>{c.nome}</td>
                <td style={{ padding: "15px" }}>{c.uf}</td>
                <td style={{ padding: "15px" }}>{c.qtdNoticias}</td>
                <td style={{ padding: "15px" }}>
                  <Link to={`/admin/cidades/${c.id}/editar`} style={{ color: "#d4af37", marginRight: "15px", textDecoration: "none" }}>EDITAR</Link>
                  <button style={{ background: "none", border: "none", color: "#b32424", cursor: "pointer", fontWeight: "bold" }}>EXCLUIR</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
}