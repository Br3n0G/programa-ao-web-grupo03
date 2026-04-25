import AdminSidebar from "../../components/layout/AdminSidebar";
import { usuarios } from "../../data/usuarios"; // Importamos sua lista oficial
import { noticias } from "../../data/noticias";

export default function AdminDashboardPage() {
  const cardStyle = {
    backgroundColor: "#171415", border: "1px solid #3a2e32", 
    padding: "20px", borderRadius: "2px", textAlign: "center" as const, 
    flex: "1 1 150px"
  };

  return (
    <div style={{ display: "flex", backgroundColor: "#0a0a0a", minHeight: "100vh" }}>
      <AdminSidebar />
      
      <main style={{ marginLeft: "240px", padding: "50px", width: "calc(100% - 240px)" }}>
        <h1 style={{ 
          color: "#d4af37", marginBottom: "40px", fontSize: "42px", 
          lineHeight: "1.2", letterSpacing: "4px", textTransform: "uppercase"
        }}>
          Terminal de Comando Central
        </h1>

        {/* 6 Cards */}
        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", marginBottom: "50px" }}>
          <div style={cardStyle}><h4 style={{color: "#a8a8a8", fontSize: "11px"}}>USUÁRIOS</h4><p style={{fontSize: "32px", color: "#e0e0e0"}}>{usuarios.length}</p></div>
          <div style={cardStyle}><h4 style={{color: "#a8a8a8"}}>PUB.</h4><p style={{fontSize: "32px", color: "#4caf50"}}>{noticias.filter(n => n.publicada).length}</p></div>
          <div style={cardStyle}><h4 style={{color: "#a8a8a8"}}>RASCUNHOS</h4><p style={{fontSize: "32px", color: "#ff9800"}}>{noticias.filter(n => !n.publicada).length}</p></div>
          <div style={cardStyle}><h4 style={{color: "#a8a8a8"}}>COMENTÁRIOS</h4><p style={{fontSize: "32px", color: "#d4af37"}}>40</p></div>
          <div style={cardStyle}><h4 style={{color: "#a8a8a8"}}>UFs</h4><p style={{fontSize: "32px", color: "#e0e0e0"}}>27</p></div>
          <div style={cardStyle}><h4 style={{color: "#a8a8a8"}}>TAGS</h4><p style={{fontSize: "32px", color: "#e0e0e0"}}>10</p></div>
        </div>

        {/* Tabela "Últimos Usuários" */}
        <div style={{ backgroundColor: "#111", padding: "25px", border: "1px solid #3a2e32" }}>
          <h2 style={{ color: "#d4af37", marginBottom: "20px", fontSize: "16px", letterSpacing: "1px" }}>
            [!] REGISTRO GERAL DE AGENTES
          </h2>
          <table style={{ width: "100%", borderCollapse: "collapse", color: "#e0e0e0" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid #b32424", textAlign: "left" }}>
                <th style={{ padding: "12px", fontSize: "12px", color: "#a8a8a8" }}>AVATAR</th>
                <th style={{ padding: "12px", fontSize: "12px", color: "#a8a8a8" }}>NOME / E-MAIL</th>
                <th style={{ padding: "12px", fontSize: "12px", color: "#a8a8a8" }}>PERFIL</th>
                <th style={{ padding: "12px", fontSize: "12px", color: "#a8a8a8" }}>DATA</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map(user => (
                <tr key={user.id} style={{ borderBottom: "1px solid #222" }}>
                <td style={{ padding: "12px" }}>
                    <img 
                    src={user.avatar || `https://api.dicebear.com/7.x/identicon/svg?seed=${user.id}`} 
                    style={{ width: "35px", height: "35px", borderRadius: "50%", border: "1px solid #3a2e32" }} 
                    />
                </td>
                <td style={{ padding: "12px" }}>
                    <div style={{ fontWeight: "bold" }}>{user.nome}</div>
                    <div style={{ fontSize: "11px", color: "#666" }}>{user.email}</div>
                </td>
                <td style={{ padding: "12px" }}>
                    <span style={{ 
                    fontSize: "10px", 
                    padding: "3px 8px", 
                    fontWeight: "bold",
                    border: "1px solid",
                    // Lógica de cores por perfil 
                    color: 
                        user.perfil === 'SUPERADMIN' ? '#d4af37' : 
                        user.perfil === 'AUTOR' ? '#b32424' : 
                        user.perfil === 'EDITOR' ? '#4a90e2' : '#888',
                    borderColor: 
                        user.perfil === 'SUPERADMIN' ? '#d4af37' : 
                        user.perfil === 'AUTOR' ? '#b32424' : 
                        user.perfil === 'EDITOR' ? '#4a90e2' : '#333'
                    }}>
                    {user.perfil}
                    </span>
                </td>
                <td style={{ padding: "12px", fontSize: "13px" }}>{new Date(user.criadoEm).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}