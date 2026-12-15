const productos = [
  {
    id: 1,
    nombre: "Camiseta Blanca Nike",
    categoria: "hombre",
    precio: 25.00,
    imagen: "img/blancanike.jpg.jpeg",
    tallas: ["S", "M", "L", "XL"],
    colores: [
      { nombre: "Blanco", hex: "#ffffff" },
      { nombre: "Negro", hex: "#111111" }
    ]
  },
  {
    id: 2,
    nombre: "Camiseta Blanca Dior",
    categoria: "hombre",
    precio: 28.00,
    imagen: "img/Dior.jpg.jpeg",
    tallas: ["S", "M", "L", "XL"],
    colores: [
      { nombre: "Blanco", hex: "#ffffff" },
      { nombre: "Negro", hex: "#111111" }
    ]
  },
  {
    id: 3,
    nombre: "Camiseta Negra Hellstar",
    categoria: "hombre",
    precio: 30.00,
    imagen: "img/Hellstar.jpg.jpeg",
    tallas: ["S", "M", "L", "XL"],
    colores: [
      { nombre: "Negro", hex: "#111111" },
      { nombre: "Azul / Negro", hex: "#1d4ed8" }
    ]
  },
  {
    id: 4,
    nombre: "Camiseta Negra Off-White",
    categoria: "hombre",
    precio: 29.00,
    imagen: "img/off-white.jpg.jpeg",
    tallas: ["S", "M", "L", "XL"],
    colores: [
      { nombre: "Negro", hex: "#111111" },
      { nombre: "Blanco", hex: "#ffffff" }
    ]
  },
  {
    id: 5,
    nombre: "Camiseta Blanca Vale Dreams",
    categoria: "hombre",
    precio: 27.00,
    imagen: "img/valedreams.jpg.jpeg",
    tallas: ["S", "M", "L", "XL"],
    colores: [
      { nombre: "Blanco", hex: "#ffffff" },
      { nombre: "Rojo / Negro", hex: "#b91c1c" }
    ]
  }
];

let carrito = [];
const seleccionColor = {};
const TELEFONO_TIENDA = "573113830250"; // Cambia por tu número con código de país (sin +)

const gridProductos = document.getElementById("grid-productos");
const listaCarrito = document.getElementById("lista-carrito");
const contadorCarrito = document.getElementById("contador-carrito");
const totalCarrito = document.getElementById("total-carrito");
const panelCarrito = document.getElementById("panel-carrito");

function mostrarProductos(categoria = "todos") {
  gridProductos.innerHTML = "";
  const filtrados = categoria === "todos"
    ? productos
    : productos.filter(p => p.categoria === categoria);

  filtrados.forEach(prod => {
    if (!seleccionColor[prod.id]) {
      seleccionColor[prod.id] = prod.colores[0].nombre;
    }

    const opcionesTallas = prod.tallas.map(t => `<option value="${t}">Talla ${t}</option>`).join("");
    const chipsColores = prod.colores.map(c => {
      const activo = seleccionColor[prod.id] === c.nombre ? "activo" : "";
      return `
       <button type="button" class="color-chip ${activo}" title="${c.nombre}" onclick="elegirColor(${prod.id}, '${c.nombre}', '${categoria}')">
          <span class="color-punto" style="background:${c.hex};"></span>
        </button>
      `;
    }).join("");

    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${prod.imagen}" alt="${prod.nombre}">
      <div class="card-body">
        <span class="card-tag">${prod.categoria}</span>
        <div class="card-title">${prod.nombre}</div>
        <div class="card-price">${prod.precio.toFixed(2)} €</div>

        <div class="color-label">Colores disponibles:</div>
        <div class="colores-lista">${chipsColores}</div>

        <select id="talla-${prod.id}">${opcionesTallas}</select>
        <button class="btn-add" onclick="agregarAlCarrito(${prod.id})">Añadir al carrito</button>
      </div>
    `;
    gridProductos.appendChild(card);
  });
}

function elegirColor(idProducto, nombreColor, categoriaActual) {
  seleccionColor[idProducto] = nombreColor;
  mostrarProductos(categoriaActual);
}

function agregarAlCarrito(id) {
  const producto = productos.find(p => p.id === id);
  const tallaElegida = document.getElementById(`talla-${id}`).value;
  const colorElegido = seleccionColor[id] || producto.colores[0].nombre;
  carrito.push({ ...producto, talla: tallaElegida, color: colorElegido });
  actualizarCarrito();
  panelCarrito.classList.add("open");
}

function eliminarDelCarrito(index) {
  carrito.splice(index, 1);
  actualizarCarrito();
}

function actualizarCarrito() {
  listaCarrito.innerHTML = "";
  let total = 0;

  carrito.forEach((item, index) => {
    total += item.precio;
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <div>
        <strong>${item.nombre}</strong><br>
        <small>Color: ${item.color} · Talla: ${item.talla} — ${item.precio.toFixed(2)} €</small>
      </div>
      <button onclick="eliminarDelCarrito(${index})" style="color:red;border:none;background:none;cursor:pointer;">Quitar</button>
    `;
    listaCarrito.appendChild(div);
  });

  contadorCarrito.textContent = carrito.length;
  totalCarrito.textContent = total.toFixed(2);
}

const metodoPagoSelect = document.getElementById("metodo-pago");
const camposTarjeta = document.getElementById("campos-tarjeta");
const avisoReembolso = document.getElementById("aviso-reembolso");
const avisoTransferencia = document.getElementById("aviso-transferencia");
const resumenPedido = document.getElementById("resumen-pedido");

function actualizarCamposPago() {
  if (!metodoPagoSelect) return;
  const metodo = metodoPagoSelect.value;
  if (avisoReembolso) avisoReembolso.classList.toggle("oculto", metodo !== "contrareembolso");
  if (avisoTransferencia) avisoTransferencia.classList.toggle("oculto", metodo !== "transferencia");
}

metodoPagoSelect.addEventListener("change", actualizarCamposPago);
actualizarCamposPago();

document.querySelectorAll(".filtro-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".filtro-btn.active").classList.remove("active");
    btn.classList.add("active");
    mostrarProductos(btn.dataset.categoria);
  });
});

const TELEFONO_PEDIDOS_WHATSAPP = "573113830250"; // Pon tu número real con código de país (sin +)

metodoPagoSelect.addEventListener("change", actualizarCamposPago);
actualizarCamposPago();

document.getElementById("btn-finalizar-compra").addEventListener("click", () => {
  if (carrito.length === 0) {
    return alert("Tu carrito está vacío.");
  }

  const nombre = document.getElementById("cliente-nombre").value.trim();
  const direccion = document.getElementById("cliente-direccion").value.trim();
  const telefono = document.getElementById("cliente-telefono").value.trim();
  const metodo = metodoPagoSelect.value;

  if (!nombre || !direccion || !telefono) {
    return alert("Completa nombre, dirección y teléfono para continuar.");
  }

  const codigoPedido = "ARC-" + Math.floor(100000 + Math.random() * 900000);
  const totalFinal = totalCarrito.textContent;
  const etiquetasPago = {
    // tarjeta: "Tarjeta (pasarela)",
    contrareembolso: "Contrareembolso",
    transferencia: "Nequi"
  };

  const pedido = {
    codigo: codigoPedido,
    fecha: new Date().toLocaleString(),
    cliente: { nombre, direccion, telefono },
    metodoPago: etiquetasPago[metodo],
    items: carrito,
    total: totalFinal
  };

  const pedidosGuardados = JSON.parse(localStorage.getItem("darcad_pedidos") || "[]");
  pedidosGuardados.push(pedido);
  localStorage.setItem("darcad_pedidos", JSON.stringify(pedidosGuardados));

  let mensaje = `Hola D'ARCAD STORE, quiero confirmar mi pedido *${codigoPedido}*:\n\n`;
  mensaje += `*Cliente:* ${nombre}\n`;
  mensaje += `*Dirección:* ${direccion}\n`;
  mensaje += `*Teléfono:* ${telefono}\n`;
  mensaje += `*Método de pago:* ${etiquetasPago[metodo]}\n\n`;
  mensaje += `*Prendas:*\n`;

  carrito.forEach(item => {
    mensaje += `- ${item.nombre} | Color: ${item.color} | Talla: ${item.talla} | ${item.precio.toFixed(2)} €\n`;
  });

  mensaje += `\n*Total:* ${totalFinal} €`;

  resumenPedido.classList.remove("oculto");
  resumenPedido.innerHTML = `
    <strong>Pedido listo (${codigoPedido})</strong><br>
    Cliente: ${nombre}<br>
    Pago: ${etiquetasPago[metodo]}<br>
    Total: ${totalFinal} €<br>
    <small>Se abrirá WhatsApp para enviar el resumen del pedido.</small>
  `;

  const urlWhatsapp = `https://wa.me/${TELEFONO_PEDIDOS_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
  window.open(urlWhatsapp, "_blank");

  carrito = [];
  actualizarCarrito();
});
mostrarProductos();

document.getElementById("cerrar-carrito")?.addEventListener("click", () => {
  document.getElementById("panel-carrito")?.classList.remove("open");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.getElementById("panel-carrito")?.classList.remove("open");
  }
});

document.getElementById("btn-carrito")?.addEventListener("click", (e) => {
  e.preventDefault();
  document.getElementById("panel-carrito")?.classList.add("open");
});