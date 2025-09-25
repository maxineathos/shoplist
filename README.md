# 🛒 Marketlist  

Aplicação simples em **Node.js** para gerenciar uma lista de compras de forma modular, organizada em pastas.  
O objetivo é praticar a modularização do código.

---

## 📌 Proposta  

Criar uma aplicação que permita:  

- **Adicionar itens** em uma lista de compras (armazenada em memória).  
- **Exibir todos os itens** no console, numerados.  
- **Organizar o código** em pastas, seguindo boas práticas de separação de responsabilidades.  

---

## 📂 Estrutura de Pastas  

```
/
|-- /controllers
|   |-- adicionarItem.js
|   |-- mostrarLista.js
|
|-- /data
|   |-- database.js
|
|-- index.js
|-- package.json
```

- **/controllers** → contém funções que manipulam a lista de compras.  
- **/data** → contém o “banco de dados” (neste caso, apenas um array em memória).  
- **index.js** → arquivo principal que executa o fluxo da aplicação.  

---

## ⚙️ Funcionalidades  

### Adicionar item  
Arquivo: `controllers/adicionarItem.js`  
```js
import { itens } from "../data/database.js"

export function adicionarItem(item) {
    itens.push(item)
}
```

### Mostrar lista  
Arquivo: `controllers/mostrarLista.js`  
```js
import { itens } from "../data/database.js";

let numero = 1;

export function mostrarLista() {
    itens.forEach(item => {
        console.log(`Item ${numero}: ${item}`);
        numero++
    });
}
```

### Base de dados  
Arquivo: `data/database.js`  
```js
export const itens = [];
```

### Arquivo principal  
Arquivo: `index.js`  
```js
import { adicionarItem } from "./controllers/adicionarItem.js"
import { mostrarLista } from "./controllers/mostrarLista.js"

adicionarItem('Shampoo');
adicionarItem('Condicionador');
// ... outros itens

// Exibe todos os itens
mostrarLista()
```

---

## 🚀 Como executar  

1. Clone este repositório  
   ```bash
   git clone https://github.com/maxineathos/marketlist.git
   cd marketlist
   ```

2. Instale as dependências  
   ```bash
   npm install
   ```

3. Execute o projeto:  
   ```bash
   node index.js
   ```

---

## 📖 Exemplo de saída no console  

```
Item 1: Shampoo
Item 2: Condicionador
Item 3: Sabonete
...
Item 28: Perfume
```