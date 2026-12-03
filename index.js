// Atividade 1 Cadastro de livros 

// Etapa 1: Criando a classe 
// Crie uma classe chamada Livro. 
// Dentro dela, crie um constructor que receba os seguintes parâmetros: 
// • titulo 
// • autor 
// • ano 
// • genero 
// Utilize o this para armazenar os valores recebidos nos atributos do objeto. 

// Etapa 2 Criando um método 
// Lista de Atividade 
// Exercício Prático 
// Dentro da classe Livro, crie um método chamado apresentarLivro(). 
// Esse método deverá exibir o título, autor, ano e gênero do livro. 

// Etapa 3 Criando objetos 
// Crie três objetos utilizando a classe Livro. 
// Utilize livros diferentes e informe todos os dados necessários durante a criação dos objetos. 

// Etapa 4 Utilizando os objetos 
// • Exiba o título do primeiro livro acessando diretamente seu atributo. 
// • Execute o método apresentarLivro() dos três objetos. 
// • Altere o gênero do segundo livro diretamente pelo objeto. 
// • Execute novamente o método do segundo livro para visualizar a alteração. 


class Livro {
    constructor (titulo, autor, ano, genero) {
        this.tituloLivro = titulo
        this.nomeAutor = autor
        this.anoLivro = ano
        this.generoLivro = genero
    } 

    apresentarLivro() {
        console.log(`Livro: ${this.tituloLivro}, ${this.nomeAutor}, ${this.anoLivro}, ${this.generoLivro}`)
    }
}

let livro1 = new Livro ("A Culpa É Das Estrelas", "John Green", 2012, "Romance")
let livro2 = new Livro ("Crime e Castigo", "Dotoesvick", 1866, "Romance")
let livro3 = new Livro ("Death Note Volume 1", "Tsugumi Ohba", 2004, "Suspense")

console.log(`Título do Primeiro Livro: ${livro1.tituloLivro}' `) // Título do Primeiro Livro
livro1.apresentarLivro()
livro2.apresentarLivro()
livro3.apresentarLivro()


// Atividade 2 Controle de funcionários 

// Etapa 1  Criando a classe 
// Crie uma classe chamada Funcionario. 
// O constructor deverá receber: 
// • nome 
// • cargo 
// • salario 
// • horasTrabalhadas 
// Armazene todas as informações utilizando this. 

// Etapa 2  Criando um método de apresentação 
// Crie um método chamado mostrarDados() que exiba todas as informações do funcionário.

// Etapa 3  Criando um método de reajuste 
// Crie um método chamado aumentarSalario() que receba um percentual de aumento. 
// O método deverá calcular o novo salário e atualizar o atributo salario. 
// Exemplo: se o funcionário recebe R$ 2.000,00 e recebe um aumento de 10%, seu novo salário 
// será R$ 2.200,00. 

// Etapa 4  Criando objetos 
// Crie dois objetos utilizando a classe Funcionario. 
// Informe dados diferentes para cada funcionário. 

// Etapa 5  Utilizando os métodos 
// • Execute mostrarDados() para os dois funcionários. 
// • Aplique um aumento de 10% no salário do primeiro funcionário. 
// • Aplique um aumento de 15% no salário do segundo funcionário. 
// • Execute novamente mostrarDados() para conferir os novos salários. 
// • Altere diretamente o cargo do primeiro funcionário. 
// • Exiba novamente os dados para verificar a alteração.


class Funcionario {
    constructor (nome, cargo, salario, horasTrabalhadas) {
        this.nomeFuncionario = nome
        this.cargoFuncionario = cargo
        this.salarioFuncionario = salario
        this.horasTrabalhadasFuncionario = horasTrabalhadas
    }

    mostrarDados () {
        console.log(`Nome Funcionario: ${this.nomeFuncionario}, Cargo: ${this.cargoFuncionario}, Salário: ${this.salarioFuncionario}, Horas Trabalhadas: ${this.horasTrabalhadasFuncionario}`)
    }

    aumentarSalario(porcentagem) {
        let aumento = (this.salarioFuncionario * porcentagem) / 100 + this.salarioFuncionario
        
        console.log(`Salário Atual: R$${this.salarioFuncionario} e reajuste de ${porcentagem}% do Salário, novo Salário: R$${aumento} `)

    }

    alteraCargo(cargo) {
        let cargoFunc = this.cargoFuncionario
        cargoFunc = cargo
        

        console.log(`O Cargo de ${this.cargoFuncionario} foi alterado para ${cargoFunc}!`)
    }
}

let funcionario1 = new Funcionario("Jorge Assis", "Analista de T.I.", 2000, 220)
let funcionario2 = new Funcionario("Murillo Fernandes", "Gestor de Logística", 5900, 180)
let funcionario3 = new Funcionario("Kauan Keasy", "Analista de PCP", 4500, 140)

// funcionario1.mostrarDados()

// funcionario1.aumentarSalario(10)
// funcionario2.aumentarSalario(15)

// funcionario1.mostrarDados()
// funcionario2.mostrarDados()
// funcionario3.mostrarDados()


funcionario1.alteraCargo("Repositor")


// Atividade 3 Sistema de gerenciamento de jogos 

// Etapa 1 Criando a classe 
// Crie uma classe chamada Jogo. 
// O constructor deverá receber: 
// • nome 
// • genero 
// • plataforma 
// • horasJogadas 
// • nota 
// Utilize this para armazenar as informações. 

// Etapa 2 Criando um método de apresentação 
// Crie um método chamado mostrarJogo() que apresente todas as informações cadastradas.

class Jogo {

    constructor (nome, genero, plataforma, horasJogadas, nota) {
        this.nomeGame = nome
        this.generoGame = genero
        this.plataformaGame = plataforma
        this.horasJogadasGame = horasJogadas
        this.notaGame = nota
    }

    mostrarJogo() {
        console.log(`Jogo: ${this.nomeGame} Gênero: ${this.generoGame} Plataforma: ${this.plataformaGame} Horas Jogadas: ${this.plataformaGame} Nota Jogo: ${nota}`)
    }

}

let marioWorld = new Jogo("Mario World", "")




// Etapa 3 Registrando horas jogadas 
// Crie um método chamado registrarHoras() que receba uma quantidade de horas e adicione 
// esse valor ao atributo horasJogadas. 


// Etapa 4 Atualizando a avaliação 
// Crie um método chamado avaliarJogo() que receba uma nota e atualize o atributo nota. 
// A nota deverá ser um número entre 0 e 10. Caso seja informado um valor fora desse 
// intervalo, o método deverá informar que a nota é inválida e não deverá alterar a avaliação 
// anterior. 


// Etapa 5 Criando objetos 
// Crie três objetos utilizando a classe Jogo. 
// Cadastre jogos diferentes, informando todos os atributos necessários. 


// Etapa 6 Utilizando os métodos 
// • Exiba as informações dos três jogos. 
// • Registre 5 horas jogadas no primeiro jogo. 
// • Registre 12 horas jogadas no segundo jogo. 
// • Atualize a nota do primeiro jogo para 9. 
// • Tente atualizar a nota do segundo jogo para 11. 
// • Exiba novamente as informações dos três jogos. 
// • Acesse diretamente o atributo horasJogadas do terceiro jogo e altere seu valor. 
// • Exiba novamente as informações do terceiro jogo.