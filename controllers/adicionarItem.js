import { itens } from "../data/database.js";

export function adicionarItem(item) {
  itens.push(item);
}
