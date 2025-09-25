import { itens } from "../data/database.js";

let numero = 1;

export function mostrarLista() {
  itens.forEach((item) => {
    console.log(`Item ${numero}: ${item}`);
    numero++;
  });
}
