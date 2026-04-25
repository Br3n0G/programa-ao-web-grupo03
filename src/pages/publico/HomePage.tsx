// src/pages/publico/HomePage.tsx
import { Link } from "react-router";
import NoticiaCard from "../../components/noticias/NoticiaCard";
import { noticias } from "../../data/noticias";
import { tags } from "../../data/tags";

export default function HomePage() {
  // Filtra apenas as notícias que estão publicadas (ignora os rascunhos)
  const noticiasPublicadas = noticias.filter(n => n.publicada);
  
  // Separa a primeira notícia para ser o Destaque (Hero) e o resto para o grid
  const noticiaDestaque = noticiasPublicadas[0];
  const outrasNoticias = noticiasPublicadas.slice(1);

  const tagDestaque = noticiaDestaque?.tags[0];

 return (
  <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 20px" }}>
    
    {/* Estrutura de colunas: Conteúdo (Esquerda) e Sidebar (Direita) */}
    <div style={{ display: "flex", gap: "40px", alignItems: "flex-start" }}>
      
      {/* ===== COLUNA DA ESQUERDA (CONTEÚDO PRINCIPAL) ===== */}
      <div style={{ flex: 3 }}>
        
        {/* HERO (NOTÍCIA DE DESTAQUE) */}
        {noticiaDestaque && (
          <div style={{ 
            position: "relative", 
            height: "550px", 
            borderRadius: "8px", 
            overflow: "hidden", 
            marginBottom: "40px",
            border: "1px solid #d4af37",
            boxShadow: "0 10px 30px rgba(179, 36, 36, 0.2)"
          }}>
            {/* Fundo com a imagem escurecida */}
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
              backgroundImage: `url(${noticiaDestaque.imagemCapa})`,
              backgroundSize: "cover", backgroundPosition: "center",
              opacity: 0.5 
            }} />
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
              background: "linear-gradient(to top, #0d0d0d 30%, transparent 100%)" 
            }} />

            {/* Conteúdo do Destaque */}
            <div style={{ 
              position: "absolute", 
              bottom: "0", 
              padding: "50px 40px", 
              width: "100%", 
              zIndex: 2,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start" 
            }}>
              {tagDestaque && (
                <span style={{ 
                  backgroundColor: tagDestaque.cor || "#b32424", 
                  color: "white", 
                  padding: "6px 12px", 
                  fontSize: "12px", 
                  fontWeight: "bold", 
                  textTransform: "uppercase", 
                  letterSpacing: "2px",
                  marginBottom: "20px" 
                }}>
                  {tagDestaque.nome}
                </span>
              )}
              
              <h1 style={{ 
                color: "#d4af37", 
                fontSize: "36px", 
                lineHeight: "1.2", 
                margin: "0 0 15px 0", 
                maxWidth: "850px", 
                textShadow: "2px 2px 8px rgba(0,0,0,1)" // Sombra mais forte para destaque
              }}>
                {noticiaDestaque.titulo}
              </h1>

              <p style={{ 
                color: "#e0e0e0", 
                fontSize: "18px", 
                lineHeight: "1.5",
                maxWidth: "650px", 
                marginBottom: "25px", 
                textShadow: "1px 1px 4px rgba(0,0,0,1)" 
              }}>
                {noticiaDestaque.subtitulo}
              </p>

              <Link to={`/noticia/${noticiaDestaque.id}`} style={{ 
                backgroundColor: "transparent", 
                color: "#d4af37", 
                border: "2px solid #d4af37", 
                padding: "12px 28px", 
                textDecoration: "none", 
                fontWeight: "bold", 
                textTransform: "uppercase", 
                display: "inline-block",
                transition: "0.3s"
              }}>
                Ler Arquivo Completo
              </Link>
            </div>
          </div>
        )}

        {/* GRID DE OUTRAS NOTÍCIAS */}
        <div>
          <h2 style={{ color: "#e0e0e0", borderBottom: "2px solid #b32424", paddingBottom: "10px", marginBottom: "20px", textTransform: "uppercase", letterSpacing: "1px" }}>
            Últimas Atualizações da Membrana
          </h2>
          
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "30px" }}>
            {outrasNoticias.map(noticia => (
              <NoticiaCard key={noticia.id} noticia={noticia} />
            ))}
          </div>
        </div>
      </div>

      {/* ===== COLUNA DA DIREITA (SIDEBAR DE BUSCA) ===== */}
      <aside style={{ 
        flex: 1, 
        minWidth: "280px", 
        backgroundColor: "#171415", 
        padding: "25px", 
        border: "1px solid #3a2e32", 
        borderRadius: "4px",
        position: "sticky",
        top: "20px"
      }}>
        <h3 style={{ color: "#d4af37", fontSize: "14px", borderBottom: "1px solid #b32424", paddingBottom: "10px", marginBottom: "20px", textTransform: "uppercase" }}>
          Filtrar por UF
        </h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "40px" }}>
          {["SP", "RJ", "MG", "SC", "AM"].map(uf => (
            <Link 
              key={uf} 
              to={`/busca/uf/${uf}`} 
              style={{ 
                color: "#a8a8a8", 
                textDecoration: "none", 
                padding: "5px 10px", 
                border: "1px solid #333", 
                fontSize: "12px",
                backgroundColor: "#0d0d0d"
              }}
            >
              {uf}
            </Link>
          ))}
        </div>

        <h3 style={{ color: "#d4af37", fontSize: "14px", borderBottom: "1px solid #b32424", paddingBottom: "10px", marginBottom: "20px", textTransform: "uppercase" }}>
          Filtrar por Cidade
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <Link to="/busca/cidade/1" style={{ color: "#a8a8a8", textDecoration: "none", fontSize: "14px" }}> São Paulo</Link>
          <Link to="/busca/cidade/2" style={{ color: "#a8a8a8", textDecoration: "none", fontSize: "14px" }}> Rio de Janeiro</Link>
          <Link to="/busca/cidade/3" style={{ color: "#a8a8a8", textDecoration: "none", fontSize: "14px" }}> Paranapiacaba</Link>
        </div>

        <h3 style={{ color: "#d4af37", fontSize: "14px", borderBottom: "1px solid #b32424", paddingBottom: "10px", margin: "40px 0 20px", textTransform: "uppercase" }}>
          Tags Populares
        </h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {tags.slice(0, 5).map(tag => (
            <Link 
              key={tag.id} 
              to={`/busca/tag/${tag.slug}`} 
              style={{ 
                color: tag.cor || "#888", 
                textDecoration: "none", 
                fontSize: "11px", 
                fontWeight: "bold"
              }}
            >
              #{tag.nome.toUpperCase()}
            </Link>
          ))}
        </div>
      </aside>

    </div>
  </div>
);
}