import { useParams, useNavigate } from "react-router";

export default function FormUFPage() {
  const { id } = useParams(); // Se houver ID na URL 
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const inputStyle = {
    width: "100%", padding: "12px", marginTop: "8px", marginBottom: "20px",
    backgroundColor: "#0d0d0d", color: "#e0e0e0", border: "1px solid #3a2e32", borderRadius: "4px"
  };

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto", padding: "40px", backgroundColor: "#171415", border: "1px solid #3a2e32" }}>
      <h2 style={{ color: "#d4af37", marginBottom: "30px", textTransform: "uppercase" }}>
        {isEditing ? `EDITAR UF (ID: ${id})` : "CADASTRAR NOVA UF"} 
      </h2>
      
      <form onSubmit={(e) => { e.preventDefault(); navigate('/admin/ufs'); }}>
        <label style={{ color: "#a8a8a8", fontSize: "12px" }}>SIGLA DA UNIDADE</label>
        <input type="text" placeholder="Ex: SP" style={inputStyle} maxLength={2} required />

        <label style={{ color: "#a8a8a8", fontSize: "12px" }}>NOME DO ESTADO </label>
        <input type="text" placeholder="Ex: São Paulo" style={inputStyle} required />

        <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
          <button type="submit" style={{ flex: 1, padding: "15px", backgroundColor: "#b32424", color: "white", border: "none", fontWeight: "bold", cursor: "pointer" }}>
            SALVAR REGISTRO 
          </button>
          <button type="button" onClick={() => navigate('/admin/ufs')} style={{ padding: "15px", backgroundColor: "#333", color: "white", border: "none", cursor: "pointer" }}>
            CANCELAR 
          </button>
        </div>
      </form>
    </div>
  );
}