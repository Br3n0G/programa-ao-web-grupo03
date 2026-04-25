export default function PainelEditorPage() {
  
  const tagsMock = [
    { nome: "Paranormal", qtd: 12 },
    { nome: "Investigação", qtd: 8 },
    { nome: "Ritual", qtd: 5 }
  ];

  return (
    <div style={{ padding: "40px", backgroundColor: "#0a0a0a", minHeight: "100vh" }}>
      <h1 style={{ color: "#d4af37", textAlign: "center", marginBottom: "40px" }}>
        PAINEL DE MODERAÇÃO
      </h1>

      {/* 4 CARDS DE MÉTRICAS (Conforme PDF 5.15) */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px", marginBottom: "40px" }}>
        <div style={{ backgroundColor: "#171415", padding: "20px", border: "1px solid #333", textAlign: "center" }}>
          <p style={{ color: "#888", fontSize: "12px" }}>PUBLICADAS</p>
          <h2 style={{ color: "#4caf50" }}>20</h2>
        </div>
        <div style={{ backgroundColor: "#171415", padding: "20px", border: "1px solid #333", textAlign: "center" }}>
          <p style={{ color: "#888", fontSize: "12px" }}>PENDENTES</p>
          <h2 style={{ color: "#ff9800" }}>1</h2>
        </div>
        <div style={{ backgroundColor: "#171415", padding: "20px", border: "1px solid #333", textAlign: "center" }}>
          <p style={{ color: "#888", fontSize: "12px" }}>COMENTÁRIOS</p>
          <h2 style={{ color: "#d4af37" }}>15</h2>
        </div>
        <div style={{ backgroundColor: "#171415", padding: "20px", border: "1px solid #333", textAlign: "center" }}>
          <p style={{ color: "#888", fontSize: "12px" }}>AUTORES</p>
          <h2 style={{ color: "#e0e0e0" }}>5</h2>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        
        {/* GRÁFICO CSS (Conforme PDF 5.15) */}
        <div style={{ backgroundColor: "#171415", padding: "20px", border: "1px solid #3a2e32" }}>
          <h3 style={{ color: "#d4af37", marginBottom: "20px", fontSize: "16px" }}>NOTÍCIAS POR TAG</h3>
          {tagsMock.map(tag => (
            <div key={tag.nome} style={{ marginBottom: "15px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", color: "#a8a8a8", fontSize: "12px", marginBottom: "5px" }}>
                <span>{tag.nome.toUpperCase()}</span>
                <span>{tag.qtd}</span>
              </div>
              <div style={{ backgroundColor: "#111", width: "100%", height: "10px", borderRadius: "5px" }}>
                <div style={{ 
                  backgroundColor: "#b32424", 
                  width: `${(tag.qtd / 15) * 100}%`, 
                  height: "100%", 
                  borderRadius: "5px"
                }}></div>
              </div>
            </div>
          ))}
        </div>

        {/* LISTA DE COMENTÁRIOS (Conforme PDF 5.15) */}
        <div style={{ backgroundColor: "#171415", padding: "20px", border: "1px solid #3a2e32" }}>
          <h3 style={{ color: "#d4af37", marginBottom: "20px", fontSize: "16px" }}>COMENTÁRIOS PENDENTES</h3>
          <div style={{ borderBottom: "1px solid #222", paddingBottom: "10px", marginBottom: "10px" }}>
            <p style={{ color: "#ccc", fontSize: "13px", fontStyle: "italic" }}>"Acredito que vi algo parecido em Paranapiacaba..."</p>
            <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
              <button style={{ color: "#4caf50", border: "1px solid #4caf50", backgroundColor: "transparent", padding: "4px 8px", fontSize: "10px", cursor: "pointer" }}>APROVAR</button>
              <button style={{ color: "#b32424", border: "1px solid #b32424", backgroundColor: "transparent", padding: "4px 8px", fontSize: "10px", cursor: "pointer" }}>REJEITAR</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}