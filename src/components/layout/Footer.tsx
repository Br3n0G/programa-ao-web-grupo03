export default function Footer() {
  return (
    <footer style={{ 
      backgroundColor: "#222", 
      color: "#ccc", 
      padding: "30px 20px", 
      textAlign: "center",
      marginTop: "auto" // Joga o footer sempre para o final da tela
    }}>
      <p style={{ margin: "0 0 10px 0" }}>&copy; 2026 Ordo News. A Membrana não pode ser rompida.</p>
      
      <div style={{ display: "flex", justifyContent: "center", gap: "20px", fontSize: "14px" }}>
        <a href="#" style={{ color: "#aaa", textDecoration: "none" }}>Sobre Nós</a>
        <a href="#" style={{ color: "#aaa", textDecoration: "none" }}>Contato</a>
        <a href="#" style={{ color: "#aaa", textDecoration: "none" }}>Termos de Uso</a>
      </div>
    </footer>
  );
}