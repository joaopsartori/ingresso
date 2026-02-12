function comprar() {
  let ingresso = document.getElementById('tipo-ingresso').value;
  let quantidade = parseInt(document.getElementById('qtd').value);

  if (isNaN(quantidade) || quantidade <= 0) {
    alert('Informe uma quantidade válida!');
    return;
  }

  comprarIngresso(ingresso, quantidade);
}

function comprarIngresso(tipo, quantidade) {
  let tipoIngresso = document.getElementById(`qtd-${tipo}`);
  let estoque = parseInt(tipoIngresso.textContent);

  if (quantidade > estoque) {
    alert(`Quantidade indisponível para ${tipo}!`);
    return;
  }

  tipoIngresso.textContent = estoque - quantidade;
  alert('Compra realizada com sucesso!');
}