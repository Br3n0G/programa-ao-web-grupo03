import { useState } from "react";
import { Link } from "react-router";

export default function PerfilLeitorPage() {
  // Estado para controlar se está editando ou apenas visualizando
  const [isEditing, setIsEditing] = useState(false);
  
  // Dados mockados (Item 5.8 do PDF)
  const [perfil, setPerfil] = useState({
    nome: "Agente Leitor",
    email: "leitor@ordorealitas.com",
    cidade: "São Paulo",
    uf: "SP",
    bio: "Apenas um observador do paranormal buscando a verdade.",
    cadastro: "20/04/2024"
  });

  const inputStyle = {
    width: "100%", padding: "8px", backgroundColor: "#0d0d0d", 
    color: "white", border: "1px solid #333", marginTop: "5px"
  };

  return (
    <div style={{ maxWidth: "900px", margin: "40px auto", padding: "0 20px", color: "#e0e0e0" }}>
      
      {/* CARD DE PERFIL COM LÓGICA DE EDIÇÃO */}
      <div style={{ display: "flex", gap: "30px", alignItems: "center", backgroundColor: "#171415", padding: "40px", border: "1px solid #3a2e32", borderRadius: "4px" }}>
        <img src="https://i.pinimg.com/474x/cb/92/93/cb9293c7bcec61125d4fc2a91c38fa26.jpg" 
             alt="Avatar" 
             style={{ width: "120px", height: "120px", borderRadius: "50%", border: "2px solid #d4af37", objectFit: "cover" }} />

        <div style={{ display: "flex", flexDirection: "column", gap: "10px", flex: 1 }}>
          {!isEditing ? (
            <>
              {/* MODO VISUALIZAÇÃO */}
              <h1 style={{ color: "#d4af37", fontSize: "32px", margin: 0 }}>{perfil.nome}</h1>
              <p style={{ color: "#a8a8a8", margin: 0 }}>E-mail: {perfil.email}</p>
              <p style={{ color: "#a8a8a8", margin: 0 }}>Localização: {perfil.cidade} / {perfil.uf}</p>
              <p style={{ color: "#a8a8a8", margin: 0 }}>Agente desde: {perfil.cadastro}</p>
              <p style={{ color: "#e0e0e0", margin: "10px 0" }}><strong>Bio:</strong> {perfil.bio}</p>
              <button onClick={() => setIsEditing(true)} style={{ width: "fit-content", padding: "8px 20px", backgroundColor: "transparent", border: "1px solid #d4af37", color: "#d4af37", fontWeight: "bold", cursor: "pointer" }}>EDITAR PERFIL</button>
            </>
          ) : (
            <>
              {/* MODO EDIÇÃO (InputField conforme PDF 5.8) */}
              <input style={inputStyle} value={perfil.nome} onChange={(e) => setPerfil({...perfil, nome: e.target.value})} placeholder="Nome" />
              <input style={inputStyle} value={perfil.bio} onChange={(e) => setPerfil({...perfil, bio: e.target.value})} placeholder="Bio" />
              <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
                <button onClick={() => setIsEditing(false)} style={{ padding: "8px 20px", backgroundColor: "#b32424", color: "white", border: "none", fontWeight: "bold", cursor: "pointer" }}>SALVAR</button>
                <button onClick={() => setIsEditing(false)} style={{ padding: "8px 20px", backgroundColor: "transparent", border: "1px solid #333", color: "#888", cursor: "pointer" }}>CANCELAR</button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* SEÇÃO DE COMENTÁRIOS COM LINKS REAIS */}
      <div style={{ marginTop: "50px" }}>
        <h2 style={{ color: "#e0e0e0", borderBottom: "2px solid #b32424", paddingBottom: "10px", marginBottom: "30px", fontSize: "20px", textTransform: "uppercase" }}>Meus Comentários</h2>
        <div style={{ backgroundColor: "#171415", padding: "20px", border: "1px solid #3a2e32" }}>
          <p style={{ fontStyle: "italic", marginBottom: "10px", color: "#dcdcdc" }}>"Isso explica muita coisa sobre o que vi em São Paulo..."</p>
          <p style={{ fontSize: "12px", color: "#d4af37" }}>
            Na notícia: <Link to="/noticia/1" style={{ color: "#d4af37" }}>Sinais de afinamento da Membrana</Link> • 20/04/2024
          </p>
        </div>
      </div>
    </div>
  );
}