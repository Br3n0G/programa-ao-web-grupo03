export type Perfil = "LEITOR" | "AUTOR" | "EDITOR" | "SUPERADMIN"; 

export interface UF {
  id: number;
  sigla: string;
  nome: string;
} 

export interface Tag {
  id: number;
  nome: string;
  slug: string;
  cor?: string;
} 

export interface Noticia {
  id: number;
  titulo: string;
  subtitulo: string;
  conteudo: string;
  imagemCapa: string;
  autorId: number;
  cidadeId: number; 
  uf: string;
  tags: Tag[];
  publicada: boolean;
  criadoEm: string;
  atualizadoEm: string; 
  visualizacoes: number;
}

export interface Usuario {
  id: number;
  nome: string;
  email: string;
  senha?: string; 
  perfil: Perfil;
  avatar?: string;  
  bio?: string;
  cidadeId: number;
  ativo: boolean;
  criadoEm: string;
}

export interface Comentario { 
  id: number; 
  noticiaId: number; 
  autorId: number; 
  texto: string; 
  criadoEm: string; 
  aprovado: boolean; 
}