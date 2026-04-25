import { BrowserRouter, Routes, Route } from "react-router";

// Importações dos Componentes e Layouts
// Layout e Públicas
import DefaultLayout from "./components/layout/DefaultLayout";
import HomePage from "./pages/publico/HomePage";
import LoginPage from "./pages/publico/LoginPage";
import CadastroPage from "./pages/publico/CadastroPage";
import LembrarSenhaPage from "./pages/publico/LembrarSenhaPage";
import DetalheNoticiaPage from "./pages/publico/DetalheNoticiaPage";
import BuscaPorUFPage from "./pages/publico/BuscaPorUFPage";
import BuscaPorTagPage from "./pages/publico/BuscaPorTagPage";
import BuscaPorCidadePage from "./pages/publico/BuscaPorCidadePage";

// Editor
import PainelEditorPage from "./pages/editor/PainelEditorPage";
import PerfilEditorPage from "./pages/editor/PerfilEditorPage";
import PublicarDespublicarPage from "./pages/editor/PublicarDespublicarPage";
import EditarQualquerNoticiaPage from "./pages/editor/EditarQualquerNoticiaPage";

// Leitor
import PerfilLeitorPage from "./pages/leitor/PerfilLeitorPage";
import ComentarLeitorPage from "./pages/leitor/ComentarLeitorPage";

// Autor e Admin 
import AutorNoticiasPage from "./pages/autor/AutorNoticiasPage";
import FormNoticiaPage from "./pages/autor/FormNoticiaPage";
import AdminDashboardPage from "./pages/superadmin/AdminDashboardPage";
import CrudUFPage from "./pages/superadmin/CrudUFPage";
import FormUFPage from "./pages/superadmin/FormUFPage";
import CrudCidadesPage from "./pages/superadmin/CrudCidadesPage";
import CrudTagsPage from "./pages/superadmin/CrudTagsPage";
import CrudUsuariosPage from "./pages/superadmin/CrudUsuariosPage";
import GerenciarComentariosPage from "./pages/superadmin/GerenciarComentariosPage";
import CrudPerfisPage from "./pages/superadmin/CrudPerfisPage";
import CrudNoticiasPage from "./pages/superadmin/CrudNoticiasPage";
import PerfilAutorPage from "./pages/autor/PerfilAutorPage";
import ComentarAutorPage from "./pages/autor/ComentarAutorPage";
import FormCidadePage from "./pages/superadmin/FormCidadePage";
import FormTagPage from "./pages/superadmin/FormTagPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        {/* ======================= ROTAS COM LAYOUT PADRÃO ======================= */}
        <Route element={<DefaultLayout />}>
          
          {/* PÚBLICO (7 páginas) */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/cadastro" element={<CadastroPage />} />
          <Route path="/lembrar-senha" element={<LembrarSenhaPage />} />
          <Route path="/noticia/:id" element={<DetalheNoticiaPage />} /> {/* ADICIONADO */}
          <Route path="/busca/uf/:sigla" element={<BuscaPorUFPage />} />
          <Route path="/busca/tag/:slug" element={<BuscaPorTagPage />} />
          <Route path="/busca/cidade/:id" element={<BuscaPorCidadePage />} />

          {/* LEITOR (2 páginas) */}
          <Route path="/leitor/perfil" element={<PerfilLeitorPage />} />
          <Route path="/leitor/comentar/:noticiaId" element={<ComentarLeitorPage />} />

          {/* AUTOR (5 páginas) */}
          <Route path="/autor/perfil" element={<PerfilAutorPage />} />
          <Route path="/autor/comentar/:noticiaId" element={<ComentarAutorPage />} />
          <Route path="/autor/noticias" element={<AutorNoticiasPage />} />
          <Route path="/autor/noticias/nova" element={<FormNoticiaPage />} />
          <Route path="/autor/noticias/:id/editar" element={<FormNoticiaPage />} />

          {/* EDITOR (4 páginas) */}
          <Route path="/editor/painel" element={<PainelEditorPage />} />
          <Route path="/editor/perfil" element={<PerfilEditorPage />} />
          <Route path="/editor/publicar/:id" element={<PublicarDespublicarPage />} />
          <Route path="/editor/noticias/:id/editar" element={<EditarQualquerNoticiaPage />} />

          {/* SUPERADMIN (Páginas de Gestão) */}
          <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
          
          {/* CRUD UF */}
          <Route path="/admin/ufs" element={<CrudUFPage />} />
          <Route path="/admin/ufs/nova" element={<FormUFPage />} />
          <Route path="/admin/ufs/:id/editar" element={<FormUFPage />} />
          
          {/* CRUD CIDADES */}
          <Route path="/admin/cidades" element={<CrudCidadesPage />} />
          <Route path="/admin/cidades/nova" element={<FormCidadePage />} />
          <Route path="/admin/cidades/:id/editar" element={<FormCidadePage />} />
          
          {/* CRUD TAGS */}
          <Route path="/admin/tags" element={<CrudTagsPage />} />
          <Route path="/admin/tags/nova" element={<FormTagPage />} />
          <Route path="/admin/tags/:id/editar" element={<FormTagPage />} />
          
          {/* OUTROS CRUDS ADMIN */}
          <Route path="/admin/usuarios" element={<CrudUsuariosPage />} />
          <Route path="/admin/comentarios" element={<GerenciarComentariosPage />} />
          <Route path="/admin/perfis" element={<CrudPerfisPage />} />
          <Route path="/admin/noticias" element={<CrudNoticiasPage />} />
          {/* Adicione se tiver os componentes de formulário: */}
          {/* <Route path="/admin/noticias/:id/editar" element={<FormNoticiaAdminPage />} /> */}
          {/* <Route path="/admin/usuarios/:id/editar" element={<FormUsuarioPage />} /> */}

        </Route>

        {/* ROTA CORINGA */}
        <Route path="*" element={<div style={{ padding: "20px", color: "red", backgroundColor: "#000", height: "100vh" }}><h1>404</h1>Página não encontrada. A Membrana apagou este registro.</div>} />
      </Routes>
    </BrowserRouter>
  );
}