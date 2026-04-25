import AdminSidebar from "../../components/layout/AdminSidebar";
import { Link } from "react-router";

export default function CrudUsuariosPage() {
  const usuariosMock = [
    { id: 1, nome: "Senhor Veríssimo", email: "verissimo@ordorealitas.com", perfil: "SUPERADMIN", status: "ATIVO" },
    { id: 2, nome: "Kian", email: "kian@conhecimento.com", perfil: "EDITOR", status: "ATIVO" },
    { id: 3, nome: "Agente Leitor", email: "leitor@email.com", perfil: "LEITOR", status: "INATIVO" },
  ];

  return (
    <div style={{ display: "flex", backgroundColor: "#0a0a0a", minHeight: "100vh" }}>
      <AdminSidebar />
      <main style={{ marginLeft: "240px", padding: "50px", width: "calc(100% - 240px)" }}>
        <h1 style={{ color: "#d4af37", marginBottom: "40px", fontSize: "36px", lineHeight: "1.2", textTransform: "uppercase"}}>
          Controle de Acesso // Usuários
        </h1>

        {/* Filtros solicitados no PDF 5.29 */}
        <div style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
          <input type="text" placeholder="Buscar por nome ou e-mail..." style={{ flex: 1, padding: "10px", backgroundColor: "#111", color: "white", border: "1px solid #333" }} />
          <select style={{ padding: "10px", backgroundColor: "#111", color: "white", border: "1px solid #333" }}>
            <option>Todos os Perfis</option>
            <option>SUPERADMIN</option>
            <option>EDITOR</option>
            <option>AUTOR</option>
            <option>LEITOR</option>
          </select>
        </div>

        <table style={{ width: "100%", borderCollapse: "collapse", color: "#e0e0e0", backgroundColor: "#171415" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid #b32424", textAlign: "left" }}>
              <th style={{ padding: "15px" }}>NOME</th>
              <th style={{ padding: "15px" }}>PERFIL</th>
              <th style={{ padding: "15px" }}>STATUS</th>
              <th style={{ padding: "15px" }}>AÇÕES</th>
            </tr>
          </thead>
          <tbody>
            {usuariosMock.map(u => (
              <tr key={u.id} style={{ borderBottom: "1px solid #333" }}>
                <td style={{ padding: "15px" }}>{u.nome}<br/><small style={{color: "#666"}}>{u.email}</small></td>
                <td style={{ padding: "15px" }}>{u.perfil}</td>
                <td style={{ padding: "15px", color: u.status === "ATIVO" ? "#4caf50" : "#b32424" }}>{u.status}</td>
                <td style={{ padding: "15px" }}>
                  <Link to={`/admin/usuarios/${u.id}/editar`} style={{ color: "#d4af37", textDecoration: "none", marginRight: "10px" }}>EDITAR</Link>
                  <button style={{ background: "none", border: "none", color: "#b32424", cursor: "pointer", fontWeight: "bold" }}>BANIR</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
}