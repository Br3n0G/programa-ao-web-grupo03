import { useParams, Link } from "react-router";
import { noticias } from "../../data/noticias";
import { usuarios } from "../../data/usuarios";

export default function DetalheNoticiaPage() {
  const { id } = useParams();
  const noticia = noticias.find(n => n.id === Number(id));

  if (!noticia) {
    return (
      <div style={{ textAlign: "center", marginTop: "100px", color: "#e0e0e0" }}>
        <h1 style={{ color: "#b32424", fontSize: "48px" }}>404</h1>
        <h2>Arquivo não encontrado.</h2>
        <Link to="/" style={{ color: "#d4af37", textDecoration: "none" }}>Voltar para a Base</Link>
      </div>
    );
  }

  const autor = usuarios.find(u => u.id === noticia.autorId);
  const paragrafos = noticia.conteudo.split('\n').filter(p => p.trim() !== '');

  return (
    <div style={{ maxWidth: "1200px", margin: "20px auto", padding: "0 20px", display: "flex", gap: "40px" }}>
      
      {/* COLUNA PRINCIPAL (70% conforme requisito 163) */}
      <main style={{ flex: "7" }}>
        
        {/* Breadcrumb (Requisito 164) */}
        <nav style={{ color: "#888", fontSize: "12px", marginBottom: "20px", textTransform: "uppercase" }}>
          Home &gt; {noticia.tags[0]?.nome} &gt; {noticia.titulo}
        </nav>

        {/* Imagem de Capa (Requisito 165) */}
        <img src={noticia.imagemCapa} style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover", border: "1px solid #3a2e32" }} alt="Capa" />

        <h1 style={{ color: "#d4af37", fontSize: "36px", marginTop: "20px" }}>{noticia.titulo}</h1>
        <h2 style={{ color: "#e0e0e0", fontSize: "20px", borderLeft: "3px solid #b32424", paddingLeft: "15px" }}>{noticia.subtitulo}</h2>

        {/* Metadados Completos (Requisito 168) */}
        <div style={{ display: "flex", alignItems: "center", gap: "15px", margin: "30px 0", padding: "15px 0", borderTop: "1px solid #333", borderBottom: "1px solid #333" }}>
          <img src={autor?.avatar} style={{ width: "50px", height: "50px", borderRadius: "50%" }} alt="Autor" />
          <div style={{ fontSize: "14px", color: "#a8a8a8" }}>
            Por <strong style={{ color: "#d4af37" }}>{autor?.nome}</strong> em {new Date(noticia.criadoEm).toLocaleDateString()} <br />
            📍 {noticia.uf} • 👁️ {noticia.visualizacoes} visualizações
          </div>
        </div>

        <div style={{ color: "#dcdcdc", fontSize: "18px", lineHeight: "1.8" }}>
          {paragrafos.map((p, i) => <p key={i} style={{ marginBottom: "20px" }}>{p}</p>)}
        </div>

        {/* Seção de Comentários (Requisitos 171 e 172) */}
        <section style={{ marginTop: "50px", borderTop: "2px solid #b32424", paddingTop: "30px" }}>
          <h3 style={{ color: "#d4af37" }}>COMENTÁRIOS</h3>
          <div style={{ backgroundColor: "#111", padding: "20px", margin: "20px 0" }}>
             <textarea placeholder="Deixe sua análise..." style={{ width: "100%", height: "100px", backgroundColor: "#000", color: "#fff", border: "1px solid #333", padding: "10px" }} />
             <button style={{ backgroundColor: "#b32424", color: "#fff", border: "none", padding: "10px 20px", marginTop: "10px", cursor: "pointer" }}>ENVIAR COMENTÁRIO</button>
          </div>
        </section>
      </main>

      {/* SIDEBAR (30% conforme requisito 173) */}
      <aside style={{ flex: "3" }}>
        <div style={{ backgroundColor: "#171415", padding: "20px", border: "1px solid #3a2e32" }}>
          <h4 style={{ color: "#d4af37", borderBottom: "1px solid #b32424" }}>SOBRE O AUTOR</h4>
          <p style={{ fontSize: "14px", color: "#ccc" }}>{autor?.bio}</p>
        </div>
      </aside>

    </div>
  );
}