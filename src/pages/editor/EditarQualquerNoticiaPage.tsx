import FormNoticiaPage from "../autor/FormNoticiaPage";

export default function EditarQualquerNoticiaPage() {
  return (
    <div>
      {/* Aviso obrigatório do PDF [cite: 245] */}
      <div style={{ backgroundColor: "#d4af37", color: "black", padding: "10px", textAlign: "center", fontWeight: "bold" }}>
        ⚠️ Você está editando uma notícia de outro autor (Modo Supervisor).
      </div>
      <FormNoticiaPage />
    </div>
  );
}