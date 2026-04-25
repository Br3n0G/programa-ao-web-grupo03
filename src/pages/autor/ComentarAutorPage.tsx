import { useParams, useNavigate } from "react-router";

export default function ComentarAutorPage() {
  const { noticiaId } = useParams();
  const navigate = useNavigate();

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto", backgroundColor: "#171415", padding: "30px", border: "1px solid #3a2e32" }}>
      <h2 style={{ color: "#d4af37", marginBottom: "20px" }}>Nota Técnica do Agente</h2>
      <p style={{ color: "#a8a8a8", marginBottom: "20px" }}>Adicionando observação ao Relatório #{noticiaId}</p>
      <textarea 
        style={{ width: "100%", height: "150px", backgroundColor: "#0d0d0d", color: "white", border: "1px solid #333", padding: "10px" }}
        placeholder="Descreva as anomalias detectadas..."
      />
      <button 
        onClick={() => navigate(-1)}
        style={{ width: "100%", marginTop: "20px", padding: "15px", backgroundColor: "#b32424", color: "white", border: "none", fontWeight: "bold", cursor: "pointer" }}
      >
        ENVIAR NOTA
      </button>
    </div>
  );
}