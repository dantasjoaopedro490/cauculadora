function saudar(nome){
    alert(`${nome}Bem vindo ao nosso site`)
}

saudar("Mario Gomes");

function media(numero1, numero2){
    let media
    media = (numero1+numero2)/2
    return media
}

function helloWord(){
    alert("Hello World")
}

function mostrarPI(){
    return Math.PI
}

let testandoRetorno = media();
console.log(media());
alert(media());
document.getElementById('resultado').innerHTML = media(8,10);

helloWord();

console.log(mostrarPI())
alert(mostrarPI())
document.getElementById('resultado').innerHTML = mostrarPI();