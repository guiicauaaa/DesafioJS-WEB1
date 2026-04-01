
let cotacaoDolar = parseFloat(window.prompt("Antes de mais nada. Quanto está a cotação do dólar agora?").replace(',', '.'));

// Desafio 1: Conversor de Medidas
function converterMedidas() {
    let metros = parseFloat(window.prompt("Digite uma distância em metros (m):").replace(',', '.'));
    let res = document.getElementById('res-medidas');

    if (isNaN(metros)) {
        res.innerHTML = "Por favor, digite um número válido.";
        return;
    }

    res.innerHTML = `
        <p>A distância de ${metros} metros, corresponde a...</p>
        <p>${(metros / 1000).toLocaleString('pt-BR')} quilômetros (Km)</p>
        <p>${(metros / 100).toLocaleString('pt-BR')} hectômetros (Hm)</p>
        <p>${(metros / 10).toLocaleString('pt-BR')} decâmetros (Dam)</p>
        <p>${(metros * 10).toLocaleString('pt-BR')} decímetros (dm)</p>
        <p>${(metros * 100).toLocaleString('pt-BR')} centímetros (cm)</p>
        <p>${(metros * 1000).toLocaleString('pt-BR')} milímetros (mm)</p>
    `;
}

// Desafio 2: Conversor de Temperaturas
function converterTemperaturas() {
    let celsius = parseFloat(window.prompt("Digite uma temperatura em °C (Celsius):").replace(',', '.'));
    let res = document.getElementById('res-temp');

    if (isNaN(celsius)) return;

    let kelvin = celsius + 273.15;
    let fahr = (celsius * 9/5) + 32;

    res.innerHTML = `
        <p>A temperatura de ${celsius}°C, corresponde a...</p>
        <p>${kelvin.toFixed(2).replace('.', ',')}°K (Kelvin)</p>
        <p>${fahr.toFixed(2).replace('.', ',')}°F (Fahrenheit)</p>
    `;
}

// Desafio 3: Conversor de Moedas
function converterMoeda() {
    let reais = parseFloat(window.prompt("Quantos R$ você tem na carteira?").replace(',', '.'));
    let res = document.getElementById('res-moeda');

    if (isNaN(reais) || isNaN(cotacaoDolar)) {
        res.innerHTML = "Erro nos valores informados.";
        return;
    }

    let dolares = reais / cotacaoDolar;

    res.innerHTML = `Com R$ ${reais.toFixed(2)} você consegue comprar US$ ${dolares.toFixed(2)}`;
}