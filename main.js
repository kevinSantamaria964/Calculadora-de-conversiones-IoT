function mostrarConversiones() {
  const valor = parseFloat(document.getElementById("valor").value);
  const unidad = document.getElementById("unidad").value;

  if (isNaN(valor)) {
    alert("Ingresa un valor válido");
    return;
  }

  let W, dBW, mW, dBm;

  switch(unidad){
    case "W":
      W = valor;
      dBW = 10 * Math.log10(W);
      mW = W * 1000;
      dBm = 10 * Math.log10(mW);
      break;
    case "dBW":
      dBW = valor;
      W = Math.pow(10, dBW/10);
      mW = W * 1000;
      dBm = 10 * Math.log10(mW);
      break;
    case "mW":
      mW = valor;
      W = mW / 1000;
      dBW = 10 * Math.log10(W);
      dBm = 10 * Math.log10(mW);
      break;
    case "dBm":
      dBm = valor;
      mW = Math.pow(10, dBm/10);
      W = mW / 1000;
      dBW = 10 * Math.log10(W);
      break;
  }

  // Mostrar resultados en la nueva sección
  const contenedor = document.getElementById("seccion-resultados");
  const resultadosDiv = document.getElementById("resultados-separados");

  resultadosDiv.innerHTML = `
    <div class="resultado-card"><p>W: <span>${Math.round(W)}</span></p></div>
    <div class="resultado-card"><p>dBW: <span>${Math.round(dBW)}</span></p></div>
    <div class="resultado-card"><p>mW: <span>${Math.round(mW)}</span></p></div>
    <div class="resultado-card"><p>dBm: <span>${Math.round(dBm)}</span></p></div>
  `;

  contenedor.style.display = "block"; // Hacer visible la sección
  contenedor.scrollIntoView({ behavior: "smooth", block: "center" });
}

function mostrarDetalles() {
  salida.innerHTML = `
    <h2>Resultados:</h2>
    <div class="result-item">
      <strong>${Math.round(W)} W</strong><br>
      <em>Fórmula:</em> W = 10^(dBW/10) o W = mW / 1000
    </div>
    <div class="result-item">
      <strong>${Math.round(dBW)} dBW</strong><br>
      <em>Fórmula:</em> dBW = 10·log₁₀(W)
    </div>
    <div class="result-item">
      <strong>${Math.round(mW)} mW</strong><br>
      <em>Fórmula:</em> mW = 10^(dBm/10)
    </div>
    <div class="result-item">
      <strong>${Math.round(dBm)} dBm</strong><br>
      <em>Fórmula:</em> dBm = 10·log₁₀(mW)
    </div>

    <h3>Detalles del cálculo:</h3>
    <p><strong>Ejemplo aplicado:</strong></p>
    <ul>
      <li>Si ${unidad} = ${valor}</li>
      <li>dBW = 10·log₁₀(${Math.round(W)}) = ${Math.round(dBW)}</li>
      <li>dBm = dBW + 30 = ${Math.round(dBm)}</li>
      <li>W = 10^(dBW/10) = ${Math.round(W)}</li>
      <li>mW = W × 1000 = ${Math.round(mW)}</li>
    </ul>
  `;
}
function calcularISP() {
  const ubh = parseFloat(document.getElementById('ubh').value);
  const dpp = parseFloat(document.getElementById('dpp').value);
  const bavg = parseFloat(document.getElementById('bavg').value);
  const a = parseFloat(document.getElementById('a').value);
  const resultDiv = document.getElementById('result');

  if (isNaN(ubh) || isNaN(dpp) || isNaN(bavg) || isNaN(a)) {
    resultDiv.innerHTML = "<p style='color:red;'>⚠️ Por favor completa todos los campos.</p>";
    return;
  }

  // Fórmulas ISP
  const Nd = ubh * dpp;
  const Traw = Nd * bavg * a;
  const BWISP = Traw * 1.3 * 1.2;

  // Mostrar resultados paso a paso
  resultDiv.innerHTML = `
    <div class="result-card">
      <h3>Paso 1️⃣ Dispositivos activos (Nd)</h3>
      <p>Nd = UBH × dpp = ${ubh} × ${dpp} = <strong>${Nd.toFixed(2)}</strong></p>

      <h3>Paso 2️⃣ Tráfico bruto en hora pico (Traw)</h3>
      <p>Traw = Nd × bavg × a = ${Nd.toFixed(2)} × ${bavg} × ${a} = <strong>${Traw.toFixed(2)} Mbps</strong></p>

      <h3>Paso 3️⃣ Internet a contratar (BWISP)</h3>
      <p>BWISP = Traw × 1.3 × 1.2 = ${Traw.toFixed(2)} × 1.3 × 1.2 = 
        <strong style="color:#007aff;font-size:1.3rem;">${BWISP.toFixed(2)} Mbps</strong>
      </p>
    </div>
  `;
}


