import AdminSidebar from "../../components/layout/AdminSidebar";

export default function CrudPerfisPage() {
  const perfis = [
    { nome: "LEITOR", cor: "#333", desc: "Acesso a notícias e comentários." },
    { nome: "AUTOR", cor: "#b32424", desc: "Cria e edita suas próprias notícias." },
    { nome: "EDITOR", cor: "#666", desc: "Modera notícias e comentários de terceiros." },
    { nome: "SUPERADMIN", cor: "#d4af37", desc: "Controle total do sistema e infraestrutura." },
  ];

  return (
    <div style={{ display: "flex", backgroundColor: "#0a0a0a", minHeight: "100vh" }}>
      <AdminSidebar />
      <main style={{ marginLeft: "240px", padding: "50px", width: "calc(100% - 240px)" }}>
        <h1 style={{ color: "#d4af37", marginBottom: "40px", textTransform: "uppercase" }}>Níveis de Acesso (Perfis)</h1>
        
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px" }}>
          {perfis.map(p => (
            <div key={p.nome} style={{ backgroundColor: "#171415", border: "1px solid #3a2e32", padding: "25px", borderTop: `5px solid ${p.cor}` }}>
              <h3 style={{ color: p.cor }}>{p.nome}</h3>
              <p style={{ color: "#a8a8a8", fontSize: "14px", marginTop: "10px" }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}