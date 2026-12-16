import { filterDespesa, filterReceita } from "./transacoes.js";
import type { Transacao } from "./types.js";

export function saldo(lista: Transacao[]): number {
  const totalDespesa = somar(filterDespesa(lista));
  const totalReceita = somar(filterReceita(lista));
  return totalReceita - totalDespesa;
}

export function somar(lista: Transacao[]): number {
  return lista.reduce((soma, t) => soma + t.valor, 0);
}

export function totalPorCategoria(lista: Transacao[]): Record<string, number> {
  const despesas = filterDespesa(lista);
  return despesas.reduce<Record<string, number>>((acc, t) => {
    const total = acc[t.categoria] ?? 0;
    acc[t.categoria] = total + t.valor;
    return acc;
  }, {});
}
