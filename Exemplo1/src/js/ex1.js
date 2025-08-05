// const usuario = {
//     senha: "123456"
// }

// const usuarioJson = JSON.stringify(usuario) //json converte esse dado para o navegador receber

//localStorage trabalha com chave(key) e valor 
// localStorage.setItem('teste',usuarioJson) //adiciona item no local storage, tem que colocar a chave

//JSON é o formato universal para o navegador ler dados, ele converte os dados

// console.log(usuarioJson)

const usuario = localStorage.getItem('usuario')
const usuarioJson = JSON.parse(usuario)

const dados = {
    nome: "fiap",
    senha: "54321"
}

const convertUsuario = JSON.stringify(dados)
localStorage.setItem('dados', convertUsuario)
