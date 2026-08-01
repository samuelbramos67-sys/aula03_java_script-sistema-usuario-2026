document.getElementById('cadastrar').addEventListener('click', function () {
    const fotoUrl = document.getElementById('foto').value;
    const nome = document.getElementById('nome').value;
    const cargo = document.getElementById('cargo').value;

    if (fotoUrl && nome && cargo) {
        const galeria = document.getElementById('galeria');


        const usuarioDiv = document.createElement('div');


        const img = document.createElement('img');
        img.src = fotoUrl;
        img.alt = `Foto de ${nome}`;
        usuarioDiv.appendChild(img);


        const nomeDiv = document.createElement('div');
        nomeDiv.className = 'nome';
        nomeDiv.textContent = nome;
        usuarioDiv.appendChild(nomeDiv);


        const cargoDiv = document.createElement('div');
        cargoDiv.className = 'cargo';
        cargoDiv.textContent = cargo;
        usuarioDiv.appendChild(cargoDiv);


        galeria.appendChild(usuarioDiv);


        document.getElementById('foto').value = '';
        document.getElementById('nome').value = '';
        document.getElementById('cargo').value = '';
    } else {
        alert('Por favor, preencha todos os campos!');
    }
});