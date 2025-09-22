
function somar(){
    const numero1 = window.document.getElementById("numero1").value
    const numero2 = window.document.getElementById("numero2").value

    const valor1 = parseInt(numero1)
    const valor2 = parseInt(numero2)

    if (isNaN(valor1) || isNaN(valor2)){
        window.document.getElementById('resultado').innerHTML = "<i> Digite um valor querido! </i>"
        return;
    }

    const resultado1 = valor1 + valor2
    const resultado2 = valor1 - valor2
    const resultado3 = valor1 * valor2
    const resultado4 = valor1 / valor2
    
    console.log(resultado1)
    console.log(resultado2)
    console.log(resultado3)
    console.log(resultado4)
    
    window.document.getElementById("resultado1").innerHTML = `${resultado1}`
    window.document.getElementById("resultado2").innerHTML = `${resultado2}`
    window.document.getElementById("resultado3").innerHTML = `${resultado3}`
    window.document.getElementById("resultado4").innerHTML = `${resultado4}`
}