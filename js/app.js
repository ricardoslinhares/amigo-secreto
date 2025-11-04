let amigos = [];

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function adicionar() {
  let amigo = document.getElementById('nome-amigo');

  if (amigo.value == '') {
    alert('Informe o nome do amigo.');
    return;
  }

  if (amigos.includes(amigo.value)) {
    alert('Nome já adicionado.');
    return;
  }

  let lista = document.getElementById('lista-amigos');

  amigos.push(amigo.value);

  if (lista.textContent == '') {
    lista.textContent = amigo.value;
  } else {
    lista.textContent += ', ' + amigo.value;
  }

  amigo.value = '';
}

function sortear() {
  if (amigos.length < 4) {
    alert('Inclua pelo menos 4 participantes.');
    return;
  }

  shuffleArray(amigos);
  let sorteio = document.getElementById('lista-sorteio');

  for (let i = 0; i < amigos.length; i++) {
    if (i == amigos.length - 1) {
      sorteio.innerHTML += `${amigos[i]} --> ${amigos[0]}<br>`;
    } else {
      sorteio.innerHTML += `${amigos[i]} --> ${amigos[i + 1]}<br>`;
    }
  }
}

function reiniciar() {
  amigos = [];
  document.getElementById('lista-amigos').innerHTML = '';
  document.getElementById('lista-sorteio').innerHTML = '';
}
