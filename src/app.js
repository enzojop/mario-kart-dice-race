// Objeto para mapear o tipo de pista ao atributo correspondente do jogador.
// Isso torna o código mais flexível e fácil de adicionar novos tipos de pista.
const blockAttributes = {
    Reta: "speed",
    Curva: "maneuverability",
    Confronto: "power"
};

// --- JOGADORES ---
//função para criar jogadores.
function createPlayer(name, speed, maneuverability, power) {
    return {
        name,
        speed,
        maneuverability,
        power,
        points: 0
    };
}

// Criando os jogadores
const player1 = createPlayer("Mario", 4, 3, 3);
const player2 = createPlayer("Luigi", 3, 4, 4);

// --- FUNÇÕES DE LÓGICA DO JOGO ---

function rollDice() {
    return Math.floor(Math.random() * 6) + 1;
}

// Função para determinar o tipo de bloco na pista
// Esta função retorna um bloco aleatório entre 'Reta', 'Curva' e 'Confronto'
// Math.random() gera um número aleatório entre 0 e 1
function getRandomBlock() {
    const random = Math.random();
    if (random < 0.5) return 'Reta';
    if (random < 0.8) return 'Curva';
    return 'Confronto';
}

// Função para declarar o vencedor
// Esta função compara os pontos dos jogadores e declara o vencedor.
function declareWinner(player1, player2) {
    console.log("\n🏁 Fim da corrida! 🏁");
    console.log("-----------------------------------");
    console.log(`🏆 Placar Final: ${player1.name} [${player1.points}] vs [${player2.points}] ${player2.name}`);

    if (player1.points > player2.points) {
        console.log(`\n🎉 ${player1.name} é o grande campeão!`);
    } else if (player2.points > player1.points) {
        console.log(`\n🎉 ${player2.name} é o grande campeão!`);
    } else {
        console.log("\n🤝 A corrida terminou em empate!");
    }
    console.log("-----------------------------------");
}

// --- MOTOR PRINCIPAL DA CORRIDA ---

function runRace(character1, character2) {
    for (let round = 1; round <= 5; round++) {
        console.log(`\n🏁 Rodada ${round}`);
        
        const block = getRandomBlock();
        const diceRoll1 = rollDice();
        const diceRoll2 = rollDice();

        const attribute = blockAttributes[block]; // Pega o atributo certo (speed, power, etc)

        console.log(`  Pista: ${block} | Atributo: ${attribute}`);

        // Obtendo as habilidades dos personagens
        const skill1 = character1[attribute];
        const skill2 = character2[attribute];

        // Cálculo do total de habilidades
        const totalSkill1 = diceRoll1 + skill1;
        const totalSkill2 = diceRoll2 + skill2;

        // Lógica do confronto
        if (block === 'Confronto') {
            console.log(`🥊 ${character1.name} (dado ${diceRoll1} + poder ${skill1} = ${totalSkill1})`);
            console.log(`🥊 ${character2.name} (dado ${diceRoll2} + poder ${skill2} = ${totalSkill2})`);

            // Determinando o vencedor do confronto
            // Math.max() é usado para garantir que os pontos não fiquem negativos
            if (totalSkill1 > totalSkill2) {
                console.log(`💥 ${character1.name} venceu o confronto! ${character2.name} perdeu 1 ponto.`);
                character2.points = Math.max(0, character2.points - 1); // Garante que pontos não fiquem negativos
            } else if (totalSkill2 > totalSkill1) {
                console.log(`💥 ${character2.name} venceu o confronto! ${character1.name} perdeu 1 ponto.`);
                character1.points = Math.max(0, character1.points - 1);
            } else {
                console.log("🤝 Empate no confronto!");
            }
        } else { // Lógica para Reta e Curva
            console.log(`🎲 ${character1.name} (dado ${diceRoll1} + ${attribute} ${skill1} = ${totalSkill1})`);
            console.log(`🎲 ${character2.name} (dado ${diceRoll2} + ${attribute} ${skill2} = ${totalSkill2})`);
            
            // Determinando o vencedor da rodada
            if (totalSkill1 > totalSkill2) {
                console.log(`🏆 ${character1.name} venceu a rodada!`);
                character1.points++;
            } else if (totalSkill2 > totalSkill1) {
                console.log(`🏆 ${character2.name} venceu a rodada!`);
                character2.points++;
            } else {
                console.log("🤝 Empate na rodada!");
            }
        }

        console.log(`📊 Placar: ${character1.name} [${character1.points}] vs [${character2.points}] ${character2.name}`);
        console.log("-----------------------------------");
    }
}


// --- INÍCIO DO PROGRAMA ---
function startGame() {
    console.log(`🚦 Corrida entre ${player1.name} e ${player2.name} vai começar!\n`);
    runRace(player1, player2); // Inicia a corrida
    declareWinner(player1, player2); // Declara o vencedor
}

startGame(); // Inicia o jogo