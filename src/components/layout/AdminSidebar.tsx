import { Link } from "react-router";

export default function AdminSidebar() {
  const linkStyle = {
    color: "#a8a8a8",
    textDecoration: "none",
    display: "block",
    padding: "12px 20px",
    fontSize: "13px",
    borderBottom: "1px solid #1a1a1a",
    transition: "0.3s",
    letterSpacing: "1px",
    fontWeight: "500"
  };

  return (
    <aside style={{ 
      width: "240px", 
      backgroundColor: "#0d0d0d", 
      height: "100vh", 
      position: "fixed", 
      left: 0, 
      top: 0, 
      borderRight: "1px solid #3a2e32",
      paddingTop: "90px",
      zIndex: 100
    }}>
      <div style={{ padding: "0 20px 15px", color: "#d4af37", fontSize: "11px", fontWeight: "bold", opacity: 0.6 }}>
        SISTEMA CENTRAL // ACESSO NÍVEL 5
      </div>
      
      {/* Links obrigatórios do PDF 5.19 e 247 */}
      <Link to="/admin/dashboard" style={linkStyle}> DASHBOARD</Link>
      <Link to="/admin/ufs" style={linkStyle}> UFs (ESTADOS)</Link>
      <Link to="/admin/cidades" style={linkStyle}> CIDADES</Link>
      <Link to="/admin/tags" style={linkStyle}> TAGS</Link>
      <Link to="/admin/noticias" style={linkStyle}> NOTÍCIAS</Link>
      <Link to="/admin/usuarios" style={linkStyle}> USUÁRIOS</Link>
      <Link to="/admin/comentarios" style={linkStyle}> COMENTÁRIOS</Link>
      <Link to="/admin/perfis" style={linkStyle}> PERFIS</Link>
    </aside>
  );
}