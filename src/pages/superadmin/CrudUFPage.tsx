import { Link } from "react-router";
import AdminSidebar from "../../components/layout/AdminSidebar";

export default function CrudUFPage() {
  const ufs = [
    { id: 1, sigla: "SP", nome: "São Paulo" },
    { id: 2, sigla: "RJ", nome: "Rio de Janeiro" }
  ];

  return (
    <div style={{ display: "flex", backgroundColor: "#0a0a0a", minHeight: "100vh" }}>
      <AdminSidebar />
      <main style={{ marginLeft: "240px", padding: "50px", width: "calc(100% - 240px)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px" }}>
        <h1 style={{ color: "#d4af37", margin: 0, textTransform: "uppercase", letterSpacing: "2px",fontSize: "32px", lineHeight: "1.2", maxWidth: "500px"}}>
            Unidades Federativas
        </h1>
          <Link to="/admin/ufs/nova" style={{ 
            backgroundColor: "#b32424", color: "white", padding: "12px 24px", 
            textDecoration: "none", fontWeight: "bold", border: "1px solid #d4af37" 
          }}>
            + NOVA UF
          </Link>
        </div>

        <table style={{ width: "100%", borderCollapse: "collapse", color: "white", backgroundColor: "#171415" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid #b32424", textAlign: "left" }}>
              <th style={{ padding: "15px" }}>ID</th>
              <th style={{ padding: "15px" }}>SIGLA</th>
              <th style={{ padding: "15px" }}>NOME</th>
              <th style={{ padding: "15px" }}>AÇÕES</th>
            </tr>
          </thead>
          <tbody>
            {ufs.map(uf => (
              <tr key={uf.id} style={{ borderBottom: "1px solid #333" }}>
                <td style={{ padding: "15px" }}>{uf.id}</td>
                <td style={{ padding: "15px" }}>{uf.sigla}</td>
                <td style={{ padding: "15px" }}>{uf.nome}</td>
                <td style={{ padding: "15px" }}>
                  <Link to={`/admin/ufs/${uf.id}/editar`} style={{ color: "#d4af37", marginRight: "15px", textDecoration: "none" }}>Editar</Link>
                  <button style={{ background: "none", border: "none", color: "#b32424", cursor: "pointer" }}>Excluir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
}