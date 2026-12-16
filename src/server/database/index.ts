export interface ICidadeRecord {
  id: number;
  nome: string;
}

const cidades = new Map<number, ICidadeRecord>();
let nextId = 1;

export const createCidade = (nome: string): ICidadeRecord => {
  const cidade = { id: nextId++, nome };
  cidades.set(cidade.id, cidade);
  return cidade;
};

export const getCidades = (): ICidadeRecord[] => Array.from(cidades.values());

export const getCidadeById = (id: number): ICidadeRecord | undefined => cidades.get(id);

export const updateCidadeById = (id: number, nome: string): boolean => {
  const cidade = cidades.get(id);
  if (!cidade) return false;

  cidades.set(id, { ...cidade, nome });
  return true;
};

export const deleteCidadeById = (id: number): boolean => cidades.delete(id);