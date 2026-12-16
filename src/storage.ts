import type { Transacao } from "./types.js";
import { readFile, writeFile, mkdir } from "node:fs/promises";

const ARQUIVO = new URL("../data/transacoes.json", import.meta.url);
const PASTA = new URL("../data/", import.meta.url);

export function ehTransacao(x: unknown): x is Transacao {
  if (
    !(
      typeof x === "object" &&
      x !== null &&
      "id" in x &&
      typeof x.id === "number" &&
      "tipo" in x &&
      "valor" in x &&
      typeof x.valor === "number" &&
      "data" in x &&
      typeof x.data === "string" &&
      "descricao" in x &&
      typeof x.descricao === "string"
    )
  ) {
    return false;
  }

  if (x.tipo === "Receita") {
    return "fonte" in x && typeof x.fonte === "string";
  }
  if (x.tipo === "Despesa") {
    return "categoria" in x && typeof x.categoria === "string";
  }
  return false;
}

export async function salvar(transacoes: Transacao[]): Promise<void> {
  await mkdir(PASTA, { recursive: true });
  const text = JSON.stringify(transacoes, null, 2);
  await writeFile(ARQUIVO, text, "utf-8");
}

export async function carregar(): Promise<Transacao[]> {
  let texto: string;
  try {
    texto = await readFile(ARQUIVO, "utf-8");
  } catch (erro: unknown) {
    if (
      typeof erro === "object" &&
      erro !== null &&
      "code" in erro &&
      erro.code === "ENOENT"
    ) {
      return [];
    }
    throw erro;
  }

  const dado: unknown = JSON.parse(texto);

  if (!Array.isArray(dado)) {
    throw new Error("O arquivo deveria conter uma lista.");
  }
  if (!dado.every(ehTransacao)) {
    throw new Error("O arquivo está corrompido.");
  }

  return dado;
}
