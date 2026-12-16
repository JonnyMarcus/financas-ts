import { ehTransacao } from "./storage.js";
import type { Transacao } from "./types.js";

export function exportarCsv(lista: Transacao[]): string {
  const cabecalho = "id,tipo,valor,data,descricao,categoria,fonte";
  const linhas = lista.map((t) => {
    const campos = [
      t.id,
      t.tipo,
      t.valor,
      t.data,
      t.descricao,
      "categoria" in t ? t.categoria : "",
      "fonte" in t ? t.fonte : "",
    ];
    return campos.join(",");
  });
  return [cabecalho, ...linhas].join("\n");
}
