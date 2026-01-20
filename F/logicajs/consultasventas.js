// ===============================
// CONSULTA DE VENTAS
// Solo se ejecuta en esta pantalla
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  if (!document.body.classList.contains("consulta-ventas-body")) return;

  const $ = (id) => document.getElementById(id);

  // -------- FORMATO MONEDA --------
  const formatoCOP = (valor) =>
    Number(valor).toLocaleString("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0,
    });

  // -------- DATOS DEMO --------
  const ventas = [
    {
      factura: "1001",
      fecha: "2026-01-02",
      cliente: "JUAN PEREZ",
      vendedor: "CARLOS",
      total: 120000,
      estado: "PAGADA",
    },
    {
      factura: "1002",
      fecha: "2026-01-03",
      cliente: "MARIA LOPEZ",
      vendedor: "ANA",
      total: 95000,
      estado: "PENDIENTE",
    },
    {
      factura: "1003",
      fecha: "2026-01-04",
      cliente: "PEDRO GOMEZ",
      vendedor: "CARLOS",
      total: 300000,
      estado: "PAGADA",
    },
  ];

  // -------- BADGE ESTADO --------
  const badgeEstado = (estado) => {
    return estado === "PAGADA"
      ? `<span class="cv-badge cv-paid">PAGADA</span>`
      : `<span class="cv-badge cv-pending">PENDIENTE</span>`;
  };

  // -------- RENDER TABLA --------
  function renderTabla(data) {
    const tbody = $("cvTbody");
    tbody.innerHTML = "";

    if (data.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align:center;font-weight:700;">
            NO SE ENCONTRARON RESULTADOS
          </td>
        </tr>`;
      return;
    }

    data.forEach((v) => {
      const fila = document.createElement("tr");
      fila.innerHTML = `
        <td>${v.factura}</td>
        <td>${v.fecha}</td>
        <td>${v.cliente}</td>
        <td>${v.vendedor}</td>
        <td>${formatoCOP(v.total)}</td>
        <td>${badgeEstado(v.estado)}</td>
        <td class="cv-actions">
          <button class="cv-btn ver" data-id="${v.factura}">👁</button>
          <button class="cv-btn editar" data-id="${v.factura}">✏</button>
          <button class="cv-btn imprimir" data-id="${v.factura}">🖨</button>
        </td>
      `;
      tbody.appendChild(fila);
    });

    accionesTabla();
  }

  // -------- ACCIONES --------
  function accionesTabla() {
    document.querySelectorAll(".ver").forEach((btn) => {
      btn.onclick = () => alert("Ver factura " + btn.dataset.id);
    });

    document.querySelectorAll(".editar").forEach((btn) => {
      btn.onclick = () => alert("Editar factura " + btn.dataset.id);
    });

    document.querySelectorAll(".imprimir").forEach((btn) => {
      btn.onclick = () => alert("Imprimir factura " + btn.dataset.id);
    });
  }

  // -------- FILTRO --------
  function filtrarVentas() {
    let resultado = [...ventas];

    const fi = $("cvFechaInicio").value;
    const ff = $("cvFechaFin").value;
    const cliente = $("cvCliente").value.trim().toUpperCase();
    const factura = $("cvFactura").value.trim();

    if (fi) resultado = resultado.filter(v => v.fecha >= fi);
    if (ff) resultado = resultado.filter(v => v.fecha <= ff);
    if (cliente) resultado = resultado.filter(v => v.cliente.includes(cliente));
    if (factura) resultado = resultado.filter(v => v.factura.includes(factura));

    renderTabla(resultado);
  }

  // -------- EVENTO FORM --------
  $("cvFilterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    filtrarVentas();
  });

  // -------- INICIAL --------
  renderTabla(ventas);
});
