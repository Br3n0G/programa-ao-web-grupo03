import { useState } from "react";
import { Link } from "react-router";

export default function LembrarSenhaPage() {
  const [enviado, setEnviado] = useState(false);

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
      <div style={{ backgroundColor: "#171415", padding: "40px", borderRadius: "8px", width: "400px", textAlign: "center", border: "1px solid #3a2e32" }}>
        <h2 style={{ color: "#d4af37", marginBottom: "20px" }}>RECUPERAR ACESSO</h2>
        
        {!enviado ? (
          <>
            <p style={{ color: "#a8a8a8", marginBottom: "20px", fontSize: "14px" }}>Digite seu e-mail para redefinir sua senha.</p>
            <input type="email" placeholder="seu@email.com" style={{ width: "100%", padding: "10px", backgroundColor: "#0d0d0d", color: "#e0e0e0", border: "1px solid #3a2e32", marginBottom: "20px" }} />
            <button onClick={() => setEnviado(true)} style={{ width: "100%", padding: "12px", backgroundColor: "#b32424", color: "white", border: "none", fontWeight: "bold", cursor: "pointer" }}>
              ENVIAR
            </button>
          </>
        ) : (
          <p style={{ color: "#4caf50", fontWeight: "bold" }}>E-mail de recuperação enviado com sucesso! Verifique sua caixa de entrada.</p>
        )}

        <Link to="/login" style={{ display: "block", marginTop: "20px", color: "#d4af37", textDecoration: "none", fontSize: "14px" }}>Voltar para o Login</Link>
      </div>
    </div>
  );
}