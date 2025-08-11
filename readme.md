# Desafio de projeto do Felipão: Mario Kart.JS

<table>
    <tr>
        <td>
            <img src="./docs/header.gif" alt="Mario Kart" width="200">
        </td>
        <td>
            <b>Um projeto do bootcamp "meutudo - Mobile Developer" da DIO.</b>
            <p>O objetivo deste desafio foi criar uma engine de lógica em JavaScript para simular uma corrida de Mario Kart, aplicando conceitos fundamentais de programação e estruturação de dados.</p>
        </td>
    </tr>
</table>

## 📜 Visão Geral do Projeto

O **Mario Kart.JS** é um simulador de corrida por turnos que recria a emoção das corridas de Mario Kart através de uma engine de lógica que processa rodadas, calcula resultados baseados nos atributos únicos dos personagens e na aleatoriedade dos dados, e, ao final, declara um grande campeão.

Este projeto foi desenvolvido como uma aplicação prática e criativa dos fundamentos da programação, utilizando uma temática universalmente reconhecida e divertida para solidificar conceitos de lógica.

## ✨ Principais Características e Mecânicas

* **Estrutura de Dados dos Personagens:** Cada personagem tem seus atributos distintos (`Velocidade`, `Manobrabilidade`, `Poder`) que impactam diretamente o gameplay e a estratégia da corrida.
* **Motor de Jogo Dinâmico:** A corrida consiste em 5 rodadas com blocos de pista aleatórios (`Reta`, `Curva`, `Confronto`), o que torna cada simulação única e imprevisível.
* **Lógica de Pontuação Estratégica:** O sistema de pontuação adiciona uma camada tática, onde vencer em Retas e Curvas concede pontos, enquanto um Confronto pode resultar na perda de pontos para o perdedor, exigindo um pouco de sorte para vencer.

## 👥 Players

<table style="border-collapse: collapse; width: 100%; margin: 0 auto;">
    <tr>
        <td style="border: 1px solid black; text-align: center; padding: 10px;">
            <p>Mario</p>
            <img src="./docs/mario.gif" alt="Mario" width="60" height="60">
        </td>
        <td style="border: 1px solid black; text-align: center; padding: 10px;">
            <p>Velocidade: 4</p>
            <p>Manobrabilidade: 3</p>
            <p>Poder: 3</p>
        </td>
         <td style="border: 1px solid black; text-align: center; padding: 10px;">
            <p>Peach</p>
            <img src="./docs/peach.gif" alt="Peach" width="60" height="60">
        </td>
        <td style="border: 1px solid black; text-align: center; padding: 10px;">
            <p>Velocidade: 3</p>
            <p>Manobrabilidade: 4</p>
            <p>Poder: 2</p>
        </td>
          <td style="border: 1px solid black; text-align: center; padding: 10px;">
            <p>Yoshi</p>
            <img src="./docs/yoshi.gif" alt="Yoshi" width="60" height="60">
        </td>
        <td style="border: 1px solid black; text-align: center; padding: 10px;">
            <p>Velocidade: 2</p>
            <p>Manobrabilidade: 4</p>
            <p>Poder: 3</p>
        </td>
    </tr>
    <tr>
        <td style="border: 1px solid black; text-align: center; padding: 10px;">
            <p>Bowser</p>
            <img src="./docs/bowser.gif" alt="Bowser" width="60" height="60">
        </td>
        <td style="border: 1px solid black; text-align: center; padding: 10px;">
            <p>Velocidade: 5</p>
            <p>Manobrabilidade: 2</p>
            <p>Poder: 5</p>
        </td>
        <td style="border: 1px solid black; text-align: center; padding: 10px;">
            <p>Luigi</p>
            <img src="./docs/luigi.gif" alt="Luigi" width="60" height="60">
        </td>
        <td style="border: 1px solid black; text-align: center; padding: 10px;">
            <p>Velocidade: 3</p>
            <p>Manobrabilidade: 4</p>
            <p>Poder: 4</p>
        </td>
        <td style="border: 1px solid black; text-align: center; padding: 10px;">
            <p>Donkey Kong</p>
            <img src="./docs/dk.gif" alt="Donkey Kong" width="60" height="60">
        </td>
        <td style="border: 1px solid black; text-align: center; padding: 10px;">
            <p>Velocidade: 2</p>
            <p>Manobrabilidade: 2</p>
            <p>Poder: 5</p>
        </td>
    </tr>
</table>

## 🕹️ Regras & Mecânicas do Desafio

-   [x] O computador deve receber dois personagens para disputar a corrida.
-   [x] A corrida deve ter 5 rodadas.
-   [x] A cada rodada, um tipo de pista é sorteado (`Reta`, `Curva` ou `Confronto`).
-   [x] **Reta:** O teste de habilidade é `d6 + Velocidade`. O vencedor ganha 1 ponto.
-   [x] **Curva:** O teste de habilidade é `d6 + Manobrabilidade`. O vencedor ganha 1 ponto.
-   [x] **Confronto:** O teste de habilidade é `d6 + Poder`. O perdedor perde 1 ponto.
-   [x] A pontuação de um jogador não pode ser negativa.
-   [x] Ao final das rodadas, vence quem acumulou mais pontos.

## 🛠️ Habilidades e Conceitos Demonstrados

Este projeto é uma demonstração prática de conceitos essenciais para o desenvolvimento de software, especialmente no ecossistema Node.js:

* **Estruturação de Lógica de Programação:** Tradução de um conjunto de regras de negócio em um algoritmo funcional e coeso.
* **Manipulação de Estruturas de Dados:** Uso de objetos para modelar entidades complexas e seus atributos.
* **Modularidade e Funções:** Divisão do problema em funções menores e reutilizáveis, promovendo um código limpo e de fácil manutenção.
* **Geração de Aleatoriedade:** Aplicação do `Math.random` para criar eventos dinâmicos, um conceito fundamental em jogos e simulações.
* **Controle de Estado:** Gerenciamento da pontuação dos jogadores ao longo das rodadas, tratando casos de borda como a pontuação mínima.

## 💼 Valor como Projeto de Portfólio

Este projeto serve como uma excelente peça de portfólio, pois:
1.  **Demonstra a aplicação prática de fundamentos:** Prova que o desenvolvedor consegue ir além da teoria e construir algo funcional.
2.  **Exemplifica a resolução de problemas:** Mostra a capacidade de analisar requisitos e implementar uma solução que atende a todos eles.
3.  **Serve como base para o back-end:** A engine de lógica criada aqui é análoga ao "cérebro" de um sistema que rodaria em um servidor. É a lógica de negócio que uma API com Node.js serviria.
4.  **É envolvente e relatável:** A temática do Mario Kart torna o projeto divertido e um ótimo ponto de partida para uma conversa técnica em uma entrevista.

## 🚀 Como Executar o Projeto

Para executar o simulador em seu ambiente local, você precisará ter o [Node.js](https://nodejs.org/) instalado.

1.  **Clone o repositório:**
    ```bash
    git clone (https://github.com/enzojop/mario-kart-dice-race.git)
    ```
2.  **Navegue até a pasta do projeto:**
    ```bash
    cd src
    ```
3.  **Execute o script principal:**
    ```bash
    node app.js
    ```

## ✅ Status do Projeto

Projeto concluído ✔️