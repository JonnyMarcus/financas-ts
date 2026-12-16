import { salvar, carregar } from "./storage.js";
import { formatar } from "./types.js";
import { saldo, totalPorCategoria } from "./relatorios.js";
import {
  adicionar,
  filterDespesa,
  filterReceita,
  filtrarPorPeriodo,
  remover,
} from "./transacoes.js";
import { writeFile } from "node:fs/promises";
import { exportarCsv } from "./exporta.js";

async function main() {
  const comando = process.argv[2];

  switch (comando) {
    case "add": {
      const lista = await carregar();
      const tipoTexto = process.argv[3];
      if (tipoTexto === "Despesa") {
        const listaAtualizada = adicionar(lista, {
          valor: Number(process.argv[4]),
          data: process.argv[5] ?? "",
          tipo: "Despesa",
          categoria: process.argv[7] ?? "",
          descricao: process.argv[6] ?? "",
        });
        await salvar(listaAtualizada);
      } else if (tipoTexto === "Receita") {
        const listaAtualizada = adicionar(lista, {
          valor: Number(process.argv[4]),
          data: process.argv[5] ?? "",
          tipo: "Receita",
          fonte: process.argv[7] ?? "",
          descricao: process.argv[6] ?? "",
        });
        await salvar(listaAtualizada);
      } else {
        console.log("Tipo inválido. Use Despesa ou Receita.");
        process.exit(1);
      }
      break;
    }
    case "list":
      {
        const lista = await carregar();
        lista.forEach((t) => {
          console.log(formatar(t));
        });
      }
      break;
    case "remove": {
      const id = Number(process.argv[3]);
      if (Number.isNaN(id)) {
        console.log("Informe um id numérico. Ex: remove 3");
        process.exit(1);
      }
      const lista = await carregar();
      const listaAtualizada = remover(lista, Number(process.argv[3]));
      await salvar(listaAtualizada);
      break;
    }
    case "report": {
      const lista = await carregar();
      console.log(`Saldo: ${saldo(lista)}`);
      break;
    }
    case "categorias": {
      const lista = await carregar();
      console.log(totalPorCategoria(lista));
      break;
    }
    case "list-despesas": {
      const lista = await carregar();
      filterDespesa(lista).forEach((t) => console.log(formatar(t)));
      break;
    }
    case "list-receitas": {
      const lista = await carregar();
      filterReceita(lista).forEach((t) => console.log(formatar(t)));
      break;
    }
    case "list-periodo": {
      const lista = await carregar();
      const inicio = process.argv[3] ?? "";
      const fim = process.argv[4] ?? "";
      filtrarPorPeriodo(lista, inicio, fim).forEach((t) =>
        console.log(formatar(t)),
      );
      break;
    }
    case "export-csv": {
      const lista = await carregar();
      await writeFile("data/transacoes.csv", exportarCsv(lista), "utf-8");
      console.log("CSV gerado em data/transacoes.csv");
      break;
    }
    default: {
      console.log(
        "Comandos: add, list, list-despesas, list-receitas, list-periodo, report, categorias, remove, export-csv",
      );
      process.exit(1);
    }
  }
}

main();
