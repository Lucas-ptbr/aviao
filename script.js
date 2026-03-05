// 1. Classe Mãe (Base)
class Voo {
    constructor(codigo, origem, destino) {
        this.codigo = codigo;
        this.origem = origem;
        this.destino = destino;
        this.altitude = 0;
    }

    decolar() {
        this.altitude = 10000;
        return `Voo ${this.codigo} decolou.`;
    }

    pousar() {
        this.altitude = 0;
        return `Voo ${this.codigo} pousou.`;
    }
}

// 2. Subclasse JatoExecutivo
class JatoExecutivo extends Voo {
    constructor(codigo, origem, destino) {
        super(codigo, origem, destino); // Chama o construtor do Voo
        this.modoSupersonico = false;
    }

    ativarSupersonico() {
        this.modoSupersonico = true;
        this.altitude = 50000; // Altitude drástica
        return "Modo Supersônico ATIVADO! Altitude: 50.000 pés.";
    }

    desativarSupersonico() {
        this.modoSupersonico = false;
        this.altitude = 10000; // Retorna à altitude normal
        return "Modo Supersônico DESATIVADO. Altitude reduzida.";
    }
}

// 3. Subclasse VooCarga
class VooCarga extends Voo {
    constructor(codigo, origem, destino, capacidadeMaxima) {
        super(codigo, origem, destino); // Chama o construtor do Voo
        this.capacidadeMaxima = capacidadeMaxima;
        this.cargaAtual = 0;
    }

    embarcarCarga(peso) {
        if (this.cargaAtual + peso <= this.capacidadeMaxima) {
            this.cargaAtual += peso;
            return `Sucesso! Carga atual: ${this.cargaAtual}kg / ${this.capacidadeMaxima}kg.`;
        } else {
            return `Erro! Excesso de peso em ${ (this.cargaAtual + peso) - this.capacidadeMaxima }kg.`;
        }
    }
}
// Instanciando os objetos (Simulação)
const meuJato = new JatoExecutivo("J-FAST", "São Paulo", "Nova York");
const meuCargueiro = new VooCarga("C-HEAVY", "Manaus", "Lisboa", 5000);

// Funções para atualizar a tela (DOM)
function controlarJato(acao) {
    const display = document.getElementById('statusJato');
    
    if (acao === 'decolar') display.innerText = meuJato.decolar();
    if (acao === 'super') display.innerText = meuJato.ativarSupersonico();
    if (acao === 'normal') display.innerText = meuJato.desativarSupersonico();
}

function carregarCarga() {
    const input = document.getElementById('pesoCarga');
    const display = document.getElementById('statusCarga');
    
    const peso = parseFloat(input.value);
    if (!isNaN(peso)) {
        const mensagem = meuCargueiro.embarcarCarga(peso);
        display.innerText = mensagem;
    }
}