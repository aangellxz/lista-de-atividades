// 1 
// const nome = "Liza";
// const idade = 17;
// const gostaDeProgramar = true;
// const altura = 1.53;
// const cores = ["Preto","Roxo","Vermelho"];

// const obj = {
//     nome: "Ângela";
//     idade: 17
// };

// console.log(nome,idade,gostaDeProgramar,altura,cores, obj)


// 2
// let str = "42";
// let converteParaNumero = Number(str);

// let resultado = converteParaNumero + 10;
// console.log(resultado);


//3

// let N1 = 10;
// let N2 = 2
// somaNumeros = (N1 + N2);
// subtracaoNumeros = (N1 - N2);
// multiplicacaoNumeros = (N1 * N2);
// divisaoNumeros = (N1 / N2);

// console.log(`A soma dos numeros é: ${somaNumeros}`)
// console.log(`A subtração dos numeros é: ${subtracaoNumeros}`)
// console.log(`A multiplicação dos numeros é: ${multiplicacaoNumeros}`)
// console.log(`A divisão dos numeros é :${divisaoNumeros}`)


//4

// let idade = 17;
// if(idade >= 18)
//     console.log("Maior de idade");
// else
//     console.log("Menor de idade");



//5
// let dia = 6;
// switch(dia){
// case 1:
// console.log("domingo")
// break;
// case 2:
// console.log("segunda")
// break;
// case 3:
// console.log("terça")
// break;
// case 4:
// console.log("quarta")
// break;
// case 5:
// console.log("quita")
// break;
// case 6:
// console.log("sexta")
// break;
// case 7:
// console.log("sabando")
// break;
// default:
// console.log("Não existe esse dia da semana")
// break;

// }

//6
// let numero =53;

// if(numero >= 10 && numero <= 20 && numero %2 ===0){
//     console.log("Este numero é par!", numero)
// } else{
//     console.log("Este numero não é par! Digite outro numero")
// };

//7

// let nome = "Ângela"
// console.log(nome.toUpperCase())
// console.log(nome.toLowerCase())
// console.log(nome.length);


//8
// let frutas = ["banana","limão","caju"];
// frutas.push("melancia");
// // frutas.pop()
// // frutas.shift()

// // let separadoPorVirgula = frutas.join(",")

// console.log(frutas)

//9

// for(let i = 1; i<= 10; i++){
// console.log(i)
// }

//10
// let nomes = ["Liza", "Ana"];
// nomes.forEach(nome => {
// console.log(`Olá, ${nome}!`);
// });

// 11
// let numeros = [2,4,6,8,10];
// let quadrados = numeros.map(n => n * n);
// console.log(quadrados);

// 12
// let listaIdades = [1,25,70,100,28,15];
// listaIdadesFiltro = listaIdades.filter((item)=> item >= 18)
// console.log("lista: ", listaIdadesFiltro)

//13
// function soma (a,b) {
//     return a + b;
// }

// soma = (a,b) => a + b;

// 16
// let obj1 = {
//     nome: "Leticya",
//     idade: 19
//     }
//     let converteParaJson = JSON.stringify(obj1)
//     let converteParaObj = JSON.parse(converteParaJson)
    
// 17
    // async function carregar() {
    // await new Promise(resolve => setTimeout(resolve, 2000));
    // console.log("Carregou!");
    // }
    
    // carregar();

// 18
// Back-end é a parte de um sistema que o usuário não vê, responsável por processar as informações, regras e acessar o banco de dados. Ele garante que os dados cheguem corretamente ao front-end.
// Exemplos de tecnologias
// ex: Node.js, Python e Java.




//  19 Comparação entre Server-side e Client-side

// a) Onde roda o código:
// - Server-side: roda no servidor
// - Client-side: roda no navegador da pessoa

// b) Linguagens usadas:
// - Server-side: PHP, Python, Node.js
// - Client-side: HTML, CSS, JavaScript

// c) Vantagens:
// - Server-side: mais seguro, pode usar banco de dados
// - Client-side: carrega mais rápido, melhora a experiência

// c) Desvantagens:
// - Server-side: pode ser mais lento, depende do servidor
// - Client-side: menos seguro, qualquer um pode ver o código
// ```

//20
//Quando a gente entra num site, o navegador manda um pedido pra internet, esse pedido vai parar no servidor onde o site tá guardado. O servidor devolve os arquivos (tipo HTML, CSS, imagens) e o navegador organiza tudo e mostra a página pra gente.
//(Usuário - Navegador - Servidor - Navegador - Página aparece ) //




//21
//node -v

//22
//O npm é o gerenciador de pacotes do Node.js. Ele serve pra instalar, atualizar e gerenciar bibliotecas e dependências que a gente usa nos projetos, facilitando o desenvolvimento.

//23
//Login e autenticação de usuário (verificar se o usuário e a senha estão corretos).
//Armazenar e buscar dados no banco de dados (como posts, produtos, mensagens).
//Processar pagamentos em compras online.

//24
//GET: usado para pegar informações do servidor (ex: carregar uma página ou lista de produtos).
//POST: usado para enviar dados para o servidor (ex: cadastrar um usuário).
//PUT: usado para atualizar informações já existentes no servidor (ex: editar o perfil).
//DELETE: usado para apagar dados do servidor (ex: excluir uma conta).


