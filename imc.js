function calcularOIMC() {
    let peso = Number(document.getElementById("Peso").value);

    let altura = Number(document.getElementById("Altura").value);

    let imc = peso / (altura * altura);
    document.getElementById("resultado").textContent = imc;

    if (imc < 18.5) {
        document.getElementById("classificacao").textContent = "Abaixo do peso";
    } else if (imc < 25) {
        document.getElementById("classificacao").textContent = "Peso normal";
    } else if (imc < 30) {
        document.getElementById("classificacao").textContent = "Sobrepeso";
    } else {
        document.getElementById("classificacao").textContent = "Obesidade";
    }
}