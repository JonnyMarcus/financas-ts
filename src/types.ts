export interface TransacaoBase {
  id: number;
  valor: number;
  data: string;
  descricao: string;
}

export interface Despesa extends TransacaoBase {
  tipo: "Despesa";
  categoria: string;
}
export interface Receita extends TransacaoBase {
  tipo: "Receita";
  fonte: string;
}

export type Transacao = Despesa | Receita;

export function formatar(t: Transacao): string {
  switch (t.tipo) {
    case "Receita":
      return `Receita: ${t.id} | Valor: ${t.valor} | Data: ${t.data} | Fonte: ${t.fonte} | Descrição: ${t.descricao}`;
    case "Despesa":
      return `Despesa: ${t.id} | Valor: ${t.valor} | Data: ${t.data} | Categoria: ${t.categoria} | Descrição: ${t.descricao}`;
  }
}

export type NovaTransacao = Omit<Despesa, "id"> | Omit<Receita, "id">;
