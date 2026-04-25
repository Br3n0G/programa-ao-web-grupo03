import AdminSidebar from "../../components/layout/AdminSidebar";

export default function GerenciarComentariosPage() {
  const comentarios = [
    { id: 1, autor: "Agente Leitor", texto: "Relato impressionante sobre o ritual.", status: "PENDENTE", data: "22/04/2026" },
    { id: 2, autor: "Investigador X", texto: "A imagem 2 parece conter símbolos de ocultismo.", status: "APROVADO", data: "21/04/2026" },
  ];

  return (
    <div style={{ display: "flex", backgroundColor: "#0a0a0a", minHeight: "100vh" }}>
      <AdminSidebar />
      <main style={{ marginLeft: "240px", padding: "50px", width: "calc(100% - 240px)" }}>
        <h1 style={{ color: "#d4af37", marginBottom: "30px", fontSize: "32px", textTransform: "uppercase" }}>Gerenciar Comentários</h1>

        {/* Ações em Lote conforme PDF 5.31 [cite: 299] */}
        <div style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
          <button style={{ backgroundColor: "#4caf50", color: "white", border: "none", padding: "10px", fontWeight: "bold" }}>APROVAR SELECIONADOS</button>
          <button style={{ backgroundColor: "#b32424", color: "white", border: "none", padding: "10px", fontWeight: "bold" }}>EXCLUIR SELECIONADOS</button>
        </div>

        <table style={{ width: "100%", borderCollapse: "collapse", color: "#e0e0e0", backgroundColor: "#171415" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid #b32424", textAlign: "left" }}>
              <th style={{ padding: "15px" }}><input type="checkbox" /></th>
              <th style={{ padding: "15px" }}>AUTOR / TEXTO</th>
              <th style={{ padding: "15px" }}>STATUS</th>
              <th style={{ padding: "15px" }}>AÇÕES</th>
            </tr>
          </thead>
          <tbody>
            {comentarios.map(c => (
              <tr key={c.id} style={{ borderBottom: "1px solid #333" }}>
                <td style={{ padding: "15px" }}><input type="checkbox" /></td>
                <td style={{ padding: "15px" }}>
                  <strong>{c.autor}</strong><br/>
                  <small style={{ color: "#a8a8a8" }}>"{c.texto}"</small>
                </td>
                <td style={{ padding: "15px", color: c.status === "APROVADO" ? "#4caf50" : "#ff9800" }}>{c.status}</td>
                <td style={{ padding: "15px" }}>
                  <button style={{ background: "none", border: "none", color: "#4caf50", cursor: "pointer", marginRight: "10px" }}>APROVAR</button>
                  <button style={{ background: "none", border: "none", color: "#b32424", cursor: "pointer" }}>REJEITAR</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
}