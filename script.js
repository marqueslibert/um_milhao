let contador = 0;

function executarTarefa() {
  contador++;
  document.getElementById("contador").innerText = contador;
}

function calcularMediaExcel() {
  const fileInput = document.getElementById("upload");
  const file = fileInput.files[0];

  if (!file) {
    alert("Selecione um arquivo primeiro.");
    return;
  }

  const btn = document.getElementById("btnCalcular");
  btn.disabled = true;
  btn.innerText = "Calculando, aguarde...";

  // Pequeno delay para dar feedback visual
  setTimeout(() => {
    const reader = new FileReader();

    reader.onload = function (e) {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: "array" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const linhas = XLSX.utils.sheet_to_json(sheet, { header: 1 });

      let soma = 0;
      let quantidade = 0;

      for (let i = 0; i < linhas.length; i++) {
        if (linhas[i][0] !== undefined) {
          soma += parseFloat(linhas[i][0]);
          quantidade++;
        }
      }

      let media = soma / quantidade;

      document.getElementById("resultado").innerText =
        "Média calculada: " + media.toFixed(4) +
        " (de " + quantidade + " valores)";

      btn.disabled = false;
      btn.innerText = "Calcular Média";
    };

    reader.readAsArrayBuffer(file);
  }, 50);
}