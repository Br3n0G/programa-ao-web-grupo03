import { usuarios } from "../../data/usuarios";
import { noticias } from "../../data/noticias"; 
import { comentarios } from "../../data/comentario"; 
import type { Comentario } from "../../types"; 

export default function PerfilAutorPage() {
  // Simulando o autor logado (ID 6 - Joui Jouki) 
  const autorLogado = usuarios.find(u => u.id === 6) || usuarios[0];
  const minhasNoticias = noticias.filter(n => n.autorId === autorLogado.id);

  // Lógica para os Cards de Estatísticas 
  const totalNoticias = minhasNoticias.length; 
  const publicadas = minhasNoticias.filter(n => n.publicada).length; 
  const rascunhos = totalNoticias - publicadas; 
  const totalVisualizacoes = minhasNoticias.reduce((acc, n) => acc + (n.visualizacoes || 0), 0); 

  const comentariosRecebidos = comentarios.filter((c: Comentario) => 
    minhasNoticias.some(n => n.id === c.noticiaId)
  ).length; 


    
  return (
    <div style={{ maxWidth: "1000px", margin: "40px auto", padding: "0 20px", color: "#e0e0e0" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "20px", marginTop: "30px" }}></div>
      {/* CABEÇALHO  */}
      <div style={{ backgroundColor: "#171415", padding: "40px", border: "1px solid #3a2e32", display: "flex", gap: "30px", alignItems: "center" }}>
        {/* Avatar Grande 120x120 */}
        <img 
          src={autorLogado.avatar} 
          alt="Avatar" 
          style={{ width: "120px", height: "120px", borderRadius: "50%", border: "2px solid #d4af37", objectFit: "cover" }} 
        /> 

        <div style={{ flex: 1 }}>
          <h1 style={{ color: "#d4af37", margin: 0, fontSize: "32px" }}>{autorLogado.nome}</h1> 
          <p style={{ color: "#a8a8a8", margin: "5px 0" }}>{autorLogado.email} • Agente desde {new Date(autorLogado.criadoEm).toLocaleDateString()}</p> 
          <p style={{ margin: "15px 0", fontSize: "14px", lineHeight: "1.5" }}>
            <strong>Bio:</strong> {autorLogado.bio || "Sem biografia disponível."}
          </p> 
          
          <button style={{ 
            padding: "8px 20px", backgroundColor: "transparent", border: "1px solid #d4af37", 
            color: "#d4af37", fontWeight: "bold", cursor: "pointer" 
          }}>EDITAR PERFIL</button> 
        </div>
      </div>

      {/*  CARDS DE ESTATÍSTICAS  */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px", marginTop: "30px" }}> 
        <div style={{ backgroundColor: "#171415", padding: "20px", border: "1px solid #333", textAlign: "center" }}>
          <p style={{ color: "#888", fontSize: "12px", marginBottom: "10px" }}>TOTAL DE NOTÍCIAS</p>
          <h2 style={{ color: "#d4af37", margin: 0 }}>{totalNoticias}</h2> 
        </div>
        <div style={{ backgroundColor: "#171415", padding: "20px", border: "1px solid #333", textAlign: "center" }}>
          <p style={{ color: "#888", fontSize: "12px", marginBottom: "10px" }}>PUBLICADAS</p>
          <h2 style={{ color: "#4caf50", margin: 0 }}>{publicadas}</h2> 
        </div>
        <div style={{ backgroundColor: "#171415", padding: "20px", border: "1px solid #333", textAlign: "center" }}>
          <p style={{ color: "#888", fontSize: "12px", marginBottom: "10px" }}>RASCUNHOS</p>
          <h2 style={{ color: "#ff9800", margin: 0 }}>{rascunhos}</h2> 
        </div>
        <div style={{ backgroundColor: "#171415", padding: "20px", border: "1px solid #333", textAlign: "center" }}>
          <p style={{ color: "#888", fontSize: "12px", marginBottom: "10px" }}>VISUALIZAÇÕES</p>
          <h2 style={{ color: "#e0e0e0", margin: 0 }}>{totalVisualizacoes}</h2> 
        </div>
      </div>
      <div style={{ backgroundColor: "#171415", padding: "20px", border: "1px solid #333", textAlign: "center" }}>
        <p style={{ color: "#888", fontSize: "12px", marginBottom: "10px" }}>COMENTÁRIOS</p>
        <h2 style={{ color: "#d4af37", margin: 0 }}>{comentariosRecebidos}</h2> 
    </div>

      {/* LISTA DE NOTÍCIAS */}
      <h2 style={{ color: "#d4af37", marginTop: "50px", borderBottom: "1px solid #b32424", paddingBottom: "10px", textTransform: "uppercase" }}>
        Meus Relatórios Recentes
      </h2>
      <div style={{ marginTop: "20px" }}>
        {minhasNoticias.map(n => (
          <div key={n.id} style={{ backgroundColor: "#111", padding: "15px", marginBottom: "10px", border: "1px solid #222", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ color: "white" }}>{n.titulo}</span>
            <span style={{ 
              color: n.publicada ? "#4caf50" : "#ff9800", 
              fontWeight: "bold", fontSize: "12px", border: "1px solid", padding: "4px 8px" 
            }}>
              {n.publicada ? "PUBLICADA" : "RASCUNHO"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}