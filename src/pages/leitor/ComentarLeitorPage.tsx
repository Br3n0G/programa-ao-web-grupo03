import { useParams, useNavigate } from "react-router";

export default function ComentarLeitorPage() {
  const { noticiaId } = useParams();
  const navigate = useNavigate();

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto", backgroundColor: "#171415", padding: "30px", border: "1px solid #3a2e32" }}>
      <h3 style={{ color: "#d4af37", marginBottom: "20px" }}>ADICIONAR NOTA AO RELATÓRIO #{noticiaId}</h3>
      <textarea 
        placeholder="Digite seu comentário (máx 500 caracteres)..." 
        style={{ width: "100%", height: "150px", backgroundColor: "#0d0d0d", color: "white", border: "1px solid #333", padding: "10px" }}
      />
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "15px" }}>
        <button onClick={() => navigate(-1)} style={{ color: "#a8a8a8", background: "none", border: "none", cursor: "pointer" }}>CANCELAR</button>
        <button style={{ backgroundColor: "#b32424", color: "white", border: "none", padding: "10px 20px", cursor: "pointer" }}>ENVIAR COMENTÁRIO</button>
      </div>
    </div>
  );
}