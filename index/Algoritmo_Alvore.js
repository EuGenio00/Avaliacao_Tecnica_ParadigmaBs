/*
Tarefa 2: Algoritmo de Árvore.
Regras:
- Raiz: Maior valor do array.
- Esquerda: Números à esquerda da raiz no array, em ordem decrescente.
- Direita: Números à direita da raiz no array, em ordem decrescente.
 */

class NoArvore {
  constructor(valor) {
    this.valor = valor;
    this.esquerda = null;
    this.direita = null;
  }
}

/* Constrói a árvore seguindo as regras de maior valor como raiz */
function construirArvoreCustomizada(listaDeNumeros) {
  // Verifica se a lista existe e se contém números
  const listaEstaVazia = !listaDeNumeros || listaDeNumeros.length === 0;

  if (listaEstaVazia) {
    return null;
  }

  // Identifica o maior valor para ser a Raiz da árvore
  const maiorValor = Math.max(...listaDeNumeros);
  const indiceDaRaiz = listaDeNumeros.indexOf(maiorValor);
  const raiz = new NoArvore(maiorValor);

  // Separa os números que estão à esquerda e à direita da raiz no array
  const itensEsquerda = listaDeNumeros.slice(0, indiceDaRaiz);
  const itensDireita = listaDeNumeros.slice(indiceDaRaiz + 1);

  // Define a regra de ordenação decrescente (do maior para o menor)
  const organizarDecrescente = (a, b) => b - a;

  itensEsquerda.sort(organizarDecrescente);
  itensDireita.sort(organizarDecrescente);

  // Conecta os números ordenados aos galhos da raiz
  raiz.esquerda = criarCadeiaDeNos(itensEsquerda);
  raiz.direita = criarCadeiaDeNos(itensDireita);

  return raiz;
}

/* Cria a sequência de nós (os "galhos") em ordem linear descendente */
function criarCadeiaDeNos(itens) {
  const semItensParaProcessar = itens.length === 0;

  if (semItensParaProcessar) {
    return null;
  }

  // O primeiro item da lista torna-se o início do galho
  let noPrincipal = new NoArvore(itens[0]);
  let noAtual = noPrincipal;

  // Conecta os demais itens sempre abaixo do anterior
  for (let i = 1; i < itens.length; i++) {
    noAtual.esquerda = new NoArvore(itens[i]);
    noAtual = noAtual.esquerda;
  }

  return noPrincipal;
}

// Demonstração dos Cenários

// Cenário 1:
const cenario1 = [3, 2, 1, 6, 0, 5];
console.log(
  "Resultado Cenário 1 (Raiz 6):",
  construirArvoreCustomizada(cenario1),
);

// Cenário 2:
const cenario2 = [7, 5, 13, 9, 1, 6, 4];
console.log(
  "Resultado Cenário 2 (Raiz 13):",
  construirArvoreCustomizada(cenario2),
);
