import { useNavigate, useParams } from "react-router";
import AdminSidebar from "../../components/layout/AdminSidebar";

export default function FormTagPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div style={{ display: "flex", backgroundColor: "#0a0a0a", minHeight: "100vh" }}>
      <AdminSidebar />
      <main style={{ marginLeft: "240px", padding: "50px", width: "calc(100% - 240px)" }}>
        <h1 style={{ color: "#d4af37", marginBottom: "30px", textTransform: "uppercase", letterSpacing: "2px" }}>
          {id ? ":: EDITAR TAG ::" : ":: NOVA TAG ::"}
        </h1>

        <div style={{ backgroundColor: "#171415", padding: "30px", border: "1px solid #3a2e32", maxWidth: "500px" }}>
          <label style={{ color: "#a8a8a8", display: "block", marginBottom: "10px", fontSize: "12px" }}>NOME DA IDENTIFICAÇÃO (TAG)</label>
          <input 
            type="text" 
            placeholder="Ex: Paranormal"
            style={{ width: "100%", padding: "12px", backgroundColor: "#0d0d0d", color: "white", border: "1px solid #333", marginBottom: "20px" }} 
          />
          
          <label style={{ color: "#a8a8a8", display: "block", marginBottom: "10px", fontSize: "12px" }}>COR DO SINALIZADOR</label>
          <input 
            type="color" 
            style={{ width: "100%", height: "40px", backgroundColor: "#0d0d0d", border: "1px solid #333", cursor: "pointer", marginBottom: "30px" }} 
          />

          <div style={{ display: "flex", gap: "15px" }}>
            <button 
              onClick={() => navigate("/admin/tags")}
              style={{ flex: 1, backgroundColor: "#b32424", color: "white", border: "none", padding: "12px", fontWeight: "bold", cursor: "pointer" }}
            >
              SALVAR REGISTRO
            </button>
            <button 
              onClick={() => navigate("/admin/tags")}
              style={{ flex: 1, backgroundColor: "transparent", color: "#666", border: "1px solid #333", padding: "12px", cursor: "pointer" }}
            >
              CANCELAR
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}