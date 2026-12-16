import type { Transacao, NovaTransacao, Despesa, Receita } from "./types.js";

export function adicionar(
  lista: Transacao[],
  nova: NovaTransacao,
): Transacao[] {
  const maiorId = lista.reduce((maior, t) => Math.max(maior, t.id), 0);
  const novoId = maiorId + 1;

  const transacaoCompleta = { ...nova, id: novoId };
  return [...lista, transacaoCompleta];
}

export function remover(lista: Transacao[], id: number): Transacao[] {
  return lista.filter((t) => t.id !== id);
}

export function filterDespesa(lista: Transacao[]): Despesa[] {
  return lista.filter((t): t is Despesa => t.tipo === "Despesa");
}

export function filterReceita(lista: Transacao[]): Receita[] {
  return lista.filter((t): t is Receita => t.tipo === "Receita");
}
export function filtrarPorPeriodo(
  lista: Transacao[],
  inicio: string,
  fim: string,
): Transacao[] {
  return lista.filter((t) => t.data >= inicio && t.data <= fim);
}
