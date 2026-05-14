export interface Recipe {
  id?: number;
  nome: string;
  nomeAutor: string;
  ingredientes: string[];
  preparo: string[];
  categoria: string;
  palavrasChave: string[];
}
