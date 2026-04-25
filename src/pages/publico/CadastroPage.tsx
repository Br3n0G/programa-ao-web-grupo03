import { Link } from "react-router";

export default function CadastroPage() {
  const inputStyle = {
    width: "100%", padding: "10px", marginTop: "5px", marginBottom: "15px",
    backgroundColor: "#0d0d0d", color: "#e0e0e0", border: "1px solid #3a2e32", borderRadius: "4px"
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "30px" }}>
      <div style={{ backgroundColor: "#171415", padding: "40px", borderRadius: "8px", width: "500px", border: "1px solid #3a2e32" }}>
        <h2 style={{ color: "#d4af37", textAlign: "center", marginBottom: "25px" }}>(CADASTRO)</h2>
        
        <label style={{ color: "#a8a8a8", fontSize: "12px" }}>NOME COMPLETO</label>
        <input type="text" style={inputStyle} />

        <label style={{ color: "#a8a8a8", fontSize: "12px" }}>E-MAIL</label>
        <input type="email" style={inputStyle} />

        <div style={{ display: "flex", gap: "10px" }}>
          <div style={{ flex: 1 }}>
            <label style={{ color: "#a8a8a8", fontSize: "12px" }}>SENHA</label>
            <input type="password" style={inputStyle} />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ color: "#a8a8a8", fontSize: "12px" }}>CONFIRMAR SENHA</label>
            <input type="password" style={inputStyle} />
          </div>
        </div>

        <label style={{ color: "#a8a8a8", fontSize: "12px" }}>BIO (OPCIONAL)</label>
        <textarea style={{ ...inputStyle, height: "80px" }} />

        <button style={{ width: "100%", padding: "12px", backgroundColor: "#b32424", color: "white", border: "none", fontWeight: "bold", cursor: "pointer", marginTop: "10px" }}>
          CRIAR CONTA
        </button>

        <p style={{ textAlign: "center", marginTop: "20px", fontSize: "14px" }}>
          <Link to="/login" style={{ color: "#d4af37", textDecoration: "none" }}>Já tem conta? Faça login</Link>
        </p>
      </div>
    </div>
  );
}