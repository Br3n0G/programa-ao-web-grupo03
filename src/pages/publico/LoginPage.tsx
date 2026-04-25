import { useNavigate } from "react-router";

export default function LoginPage() {
  const navigate = useNavigate();

  // Estilo compartilhado para os inputs para manter o visual limpo
  const inputStyle = {
    width: "100%", padding: "10px", marginTop: "5px", 
    backgroundColor: "#0d0d0d", color: "#e0e0e0", 
    border: "1px solid #4a3b3f", borderRadius: "3px", outline: "none"
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: "40px" }}>
      
      <div style={{ 
        backgroundColor: "#171415", 
        border: "1px solid #3a2e32", 
        padding: "40px", 
        borderRadius: "4px", 
        width: "400px", 
        boxShadow: "0 10px 30px rgba(0,0,0,0.8)",
        borderTop: "3px solid #d4af37" // Detalhe dourado no topo
      }}>
        <h2 style={{ textAlign: "center", color: "#d4af37", letterSpacing: "1px", marginBottom: "30px", textTransform: "uppercase" }}>Acessar Terminal</h2>
        
        <div style={{ marginBottom: "20px" }}>
          <label style={{ color: "#a8a8a8", fontSize: "12px", textTransform: "uppercase", letterSpacing: "1px" }}>E-mail de Agente</label><br />
          <input type="email" placeholder="nome@ordorealitas.com" style={inputStyle} />
        </div>
        
        <div style={{ marginBottom: "20px" }}>
          <label style={{ color: "#a8a8a8", fontSize: "12px", textTransform: "uppercase", letterSpacing: "1px" }}>Senha (Nível de Exposição)</label><br />
          <input type="password" placeholder="••••••••" style={inputStyle} />
        </div>

        <button style={{ 
          width: "100%", padding: "12px", marginTop: "10px", 
          backgroundColor: "#b32424", color: "white", 
          border: "1px solid #801616", borderRadius: "3px", 
          cursor: "pointer", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "2px"
        }}>
          Conectar
        </button>

        <div style={{ marginTop: "20px", textAlign: "center", fontSize: "13px" }}>
          <a href="/lembrar-senha" style={{ display: "block", color: "#a8a8a8", marginBottom: "8px", textDecoration: "none" }}>Esqueceu seu selo de acesso?</a>
        </div>
      </div>

      {/* --- ACESSO RÁPIDO --- */}
      <div style={{ marginTop: "50px", textAlign: "center" }}>
        <h3 style={{ color: "#a8a8a8", fontSize: "14px", textTransform: "uppercase", letterSpacing: "1px" }}>Acesso Rápido de Teste</h3>
        <div style={{ display: "flex", gap: "10px", justifyContent: "center", marginTop: "15px" }}>
          
          {['LEITOR', 'AUTOR', 'EDITOR', 'SUPERADMIN'].map((perfil, idx) => {
            const rotas = ['/leitor/perfil', '/autor/noticias', '/editor/painel', '/admin/dashboard'];
            return (
              <button 
                key={perfil}
                onClick={() => navigate(rotas[idx])}
                style={{ 
                  backgroundColor: "transparent", color: "#d4af37", 
                  border: "1px solid #d4af37", padding: "8px 15px", 
                  cursor: "pointer", fontWeight: "bold", fontSize: "12px", borderRadius: "2px"
                }}>
                {perfil}
              </button>
            )
          })}
        </div>
      </div>

    </div>
  );
}