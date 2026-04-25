import { Link } from "react-router";
import type { Noticia } from "../../types";

interface NoticiaCardProps {
  noticia: Noticia;
}

export default function NoticiaCard({ noticia }: NoticiaCardProps) {
  // Aqui o código procura no nosso arquivo tags.ts qual é o nome da tag (ex: 1 = Paranormal)
  const tagPrincipal = noticia.tags[0];

  return (
    <div style={{
      backgroundColor: "#171415",
      border: "1px solid #3a2e32",
      borderRadius: "4px",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      height: "100%",
      boxShadow: "0 4px 10px rgba(0,0,0,0.5)"
    }}>
      {/* Imagem com borda de "sangue" inferior */}
      <img 
        src={noticia.imagemCapa} 
        alt={noticia.titulo} 
        style={{ width: "100%", height: "200px", objectFit: "cover", borderBottom: "2px solid #b32424" }} 
      />
      
      <div style={{ padding: "20px", display: "flex", flexDirection: "column", flex: 1 }}>
        <div style={{ marginBottom: "12px" }}>
          <span style={{ 
            backgroundColor: "#b32424", color: "white", padding: "4px 8px", 
            fontSize: "11px", borderRadius: "2px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1px"
          }}>
            {tagPrincipal ? tagPrincipal.nome : "Geral"}
          </span>
        </div>
        
        <h3 style={{ color: "#d4af37", margin: "0 0 10px 0", fontSize: "18px", lineHeight: "1.4" }}>
          {noticia.titulo}
        </h3>
        
        <p style={{ color: "#a8a8a8", fontSize: "14px", flex: 1, marginBottom: "20px", lineHeight: "1.5" }}>
          {noticia.subtitulo}
        </p>
        
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #3a2e32", paddingTop: "15px" }}>
           <span style={{ fontSize: "12px", color: "#666" }}>
             {new Date(noticia.criadoEm).toLocaleDateString('pt-BR')}
           </span>
           <Link to={`/noticia/${noticia.id}`} style={{ color: "#d4af37", textDecoration: "none", fontWeight: "bold", fontSize: "13px", textTransform: "uppercase" }}>
             Investigar ➔
           </Link>
        </div>
      </div>
    </div>
  );
}