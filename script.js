document.getElementById('simulateBtn').addEventListener('click', function() {
    const pests = parseInt(document.getElementById('pests').value);
    const control = document.getElementById('control').value;
    let remaining = pests;
    let impact = '';

    switch(control) {
        case 'cultural':
            remaining = Math.round(pests * 0.7); // reduz 30%
            impact = 'Método sustentável, pouco impacto ambiental.';
            break;
        case 'biologico':
            remaining = Math.round(pests * 0.5); // reduz 50%
            impact = 'Controle biológico eficiente, impacto ambiental baixo.';
            break;
        case 'quimico':
            remaining = Math.round(pests * 0.2); // reduz 80%
            impact = 'Controle químico potente, mas com maior impacto ambiental.';
            break;
        default:
            remaining = pests;
            impact = 'Selecione um método de controle.';
    }

    document.getElementById('result').innerHTML = 
        `Pragas restantes: ${remaining} <br> Impacto: ${impact}`;
});