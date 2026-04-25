import { useNavigate, useParams } from "react-router";
import AdminSidebar from "../../components/layout/AdminSidebar";

export default function FormCidadePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div style={{ display: "flex", backgroundColor: "#0a0a0a", minHeight: "100vh" }}>
      <AdminSidebar />
      <main style={{ marginLeft: "240px", padding: "50px", width: "calc(100% - 240px)" }}>
        <h1 style={{ color: "#d4af37", marginBottom: "30px" }}>{id ? "EDITAR CIDADE" : "NOVA CIDADE"}</h1>
        <div style={{ backgroundColor: "#171415", padding: "30px", border: "1px solid #3a2e32", maxWidth: "500px" }}>
          <label style={{ color: "#a8a8a8", display: "block", marginBottom: "10px" }}>NOME DA CIDADE</label>
          <input type="text" style={{ width: "100%", padding: "10px", backgroundColor: "#0d0d0d", color: "white", border: "1px solid #333", marginBottom: "20px" }} />
          <button onClick={() => navigate("/admin/cidades")} style={{ backgroundColor: "#b32424", color: "white", border: "none", padding: "12px 25px", fontWeight: "bold", cursor: "pointer" }}>SALVAR</button>
        </div>
      </main>
    </div>
  );
}