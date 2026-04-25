import { Link } from "react-router";

export default function Header() {
  return (
    <header style={{ 
      display: "flex", 
      justifyContent: "space-between", 
      alignItems: "center", 
      padding: "20px 40px", 
      backgroundColor: "#171415", 
      borderBottom: "2px solid #b32424", // Linha de sangue/fogo
      boxShadow: "0 4px 15px rgba(179, 36, 36, 0.2)" // Brilho vermelho
    }}>
      {/* Logo Dourada */}
      <div>
        <Link to="/" style={{ color: "#d4af37", textDecoration: "none", fontSize: "26px", fontWeight: "bold", letterSpacing: "2px", textTransform: "uppercase" }}>
          Ordo News
        </Link>
      </div>

      <nav style={{ display: "flex", gap: "25px", alignItems: "center" }}>
        <Link to="/" style={{ color: "#e0e0e0", textDecoration: "none", fontWeight: "500", textTransform: "uppercase", fontSize: "14px" }}>Home</Link>
        <Link to="/login" style={{ color: "#e0e0e0", textDecoration: "none", fontWeight: "500", textTransform: "uppercase", fontSize: "14px" }}>Login</Link>
        <Link to="/cadastro" style={{ 
          backgroundColor: "#b32424", 
          color: "white", 
          padding: "8px 20px", 
          borderRadius: "2px", 
          textDecoration: "none", 
          fontWeight: "bold",
          border: "1px solid #d4af37", // Borda dourada no botão vermelho
          textTransform: "uppercase",
          fontSize: "14px"
        }}>
        (Cadastro)
        </Link>
      </nav>
    </header>
  );
}