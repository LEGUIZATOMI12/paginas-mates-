
// Carrito de compras - Array para guardar los productos
let carrito = [];

// Productos disponibles con sus datos
const productos = {
    'calabaza': {
        nombre: 'Mate Calabaza Premium',
        precio: 25000,
        imagen: 'mate-calabaza.jpg'
    },
    'algarrobo': {
        nombre: 'Mate de Algarrobo',
        precio: 35000,
        imagen: 'mate-algarrobo.jpg'
    },
    'alpaca': {
        nombre: 'Mate de Alpaca',
        precio: 45000,
        imagen: 'mate-alpaca.jpg'
    },
    'kit': {
        nombre: 'Kit Completo',
        precio: 65000,
        imagen: 'kit-completo.jpg'
    }
};

// Función para formatear precio en pesos argentinos
function formatearPrecio(precio) {
    return `$${precio.toLocaleString('es-AR')}`;
}

// Función para agregar producto al carrito
function agregarAlCarrito(productoId) {
    const producto = productos[productoId];
    
    // Verificar si el producto ya está en el carrito
    const productoExistente = carrito.find(item => item.id === productoId);
    
    if (productoExistente) {
        // Si ya existe, aumentar la cantidad
        productoExistente.cantidad++;
    } else {
        // Si no existe, agregarlo con cantidad 1
        carrito.push({
            id: productoId,
            nombre: producto.nombre,
            precio: producto.precio,
            imagen: producto.imagen,
            cantidad: 1
        });
    }
    
    // Actualizar la interfaz
    actualizarCarrito();
    mostrarNotificacion(`${producto.nombre} agregado al carrito! 🧉`);
}

// Función para eliminar producto del carrito
function eliminarDelCarrito(productoId) {
    const index = carrito.findIndex(item => item.id === productoId);
    
    if (index !== -1) {
        const nombreProducto = carrito[index].nombre;
        carrito.splice(index, 1);
        actualizarCarrito();
        mostrarNotificacion(`${nombreProducto} eliminado del carrito`);
    }
}

// Función para cambiar cantidad de un producto
function cambiarCantidad(productoId, nuevaCantidad) {
    const producto = carrito.find(item => item.id === productoId);
    
    if (producto && nuevaCantidad > 0) {
        producto.cantidad = parseInt(nuevaCantidad);
        actualizarCarrito();
    } else if (nuevaCantidad <= 0) {
        eliminarDelCarrito(productoId);
    }
}

// Función para calcular el total del carrito
function calcularTotal() {
    return carrito.reduce((total, item) => total + (item.precio * item.cantidad), 0);
}

// Función para contar total de items
function contarItems() {
    return carrito.reduce((total, item) => total + item.cantidad, 0);
}

// Función para actualizar la interfaz del carrito
function actualizarCarrito() {
    const contador = document.getElementById('contador-carrito');
    const listaCarrito = document.getElementById('lista-carrito');
    const totalCarrito = document.getElementById('total-carrito');
    
    // Actualizar contador
    const totalItems = contarItems();
    if (contador) {
        contador.textContent = totalItems;
        contador.style.display = totalItems > 0 ? 'inline' : 'none';
    }
    
    // Actualizar lista de productos
    if (listaCarrito) {
        if (carrito.length === 0) {
            listaCarrito.innerHTML = '<p class="carrito-vacio">Tu carrito está vacío 🧉</p>';
        } else {
            listaCarrito.innerHTML = carrito.map(item => `
                <div class="item-carrito" data-id="${item.id}">
                    <div class="item-info">
                        <h4>${item.nombre}</h4>
                        <p class="precio">${formatearPrecio(item.precio)}</p>
                    </div>
                    <div class="item-controles">
                        <button onclick="cambiarCantidad('${item.id}', ${item.cantidad - 1})" class="btn-cantidad">-</button>
                        <input type="number" value="${item.cantidad}" min="1" onchange="cambiarCantidad('${item.id}', this.value)" class="input-cantidad">
                        <button onclick="cambiarCantidad('${item.id}', ${item.cantidad + 1})" class="btn-cantidad">+</button>
                        <button onclick="eliminarDelCarrito('${item.id}')" class="btn-eliminar">🗑️</button>
                    </div>
                    <div class="item-subtotal">
                        ${formatearPrecio(item.precio * item.cantidad)}
                    </div>
                </div>
            `).join('');
        }
    }
    
    // Actualizar total
    if (totalCarrito) {
        const total = calcularTotal();
        totalCarrito.innerHTML = `
            <strong>Total: ${formatearPrecio(total)}</strong>
            ${total >= 50000 ? '<p class="envio-gratis">🚚 ¡Envío GRATIS!</p>' : '<p class="envio-pago">+ Envío: $3.000</p>'}
        `;
    }
    
    // Guardar carrito en localStorage
    guardarCarrito();
}

// Función para mostrar notificaciones
function mostrarNotificacion(mensaje) {
    const notificacion = document.createElement('div');
    notificacion.className = 'notificacion';
    notificacion.textContent = mensaje;
    
    document.body.appendChild(notificacion);
    
    // Mostrar notificación
    setTimeout(() => notificacion.classList.add('mostrar'), 100);
    
    // Ocultar notificación después de 3 segundos
    setTimeout(() => {
        notificacion.classList.remove('mostrar');
        setTimeout(() => document.body.removeChild(notificacion), 300);
    }, 3000);
}

// Función para vaciar el carrito
function vaciarCarrito() {
    if (carrito.length > 0) {
        if (confirm('¿Estás seguro de que quieres vaciar el carrito?')) {
            carrito = [];
            actualizarCarrito();
            mostrarNotificacion('Carrito vaciado');
        }
    }
}

// Función para finalizar compra
function finalizarCompra() {
    if (carrito.length === 0) {
        alert('Tu carrito está vacío');
        return;
    }
    
    const total = calcularTotal();
    const envio = total >= 50000 ? 0 : 3000;
    const totalFinal = total + envio;
    
    let mensaje = `🧉 *Pedido de Mates Artesanales* 🧉\n\n`;
    mensaje += `*Productos:*\n`;
    
    carrito.forEach(item => {
        mensaje += `• ${item.cantidad}x ${item.nombre} - ${formatearPrecio(item.precio * item.cantidad)}\n`;
    });
    
    mensaje += `\n*Subtotal:* ${formatearPrecio(total)}\n`;
    mensaje += `*Envío:* ${envio === 0 ? 'GRATIS 🚚' : formatearPrecio(envio)}\n`;
    mensaje += `*TOTAL:* ${formatearPrecio(totalFinal)}\n\n`;
    mensaje += `¡Gracias por tu compra! 😊`;
    
    // Crear enlace de WhatsApp
    const numeroWhatsApp = '5402915069511';
    const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;
    
    // Confirmar y redirigir
    if (confirm(`Total a pagar: ${formatearPrecio(totalFinal)}\n\n¿Confirmar pedido por WhatsApp?`)) {
        window.open(urlWhatsApp, '_blank');
        // Opcional: vaciar carrito después de la compra
        carrito = [];
        actualizarCarrito();
    }
}

// Función para guardar carrito en localStorage
function guardarCarrito() {
    localStorage.setItem('carritoMates', JSON.stringify(carrito));
}

// Función para cargar carrito desde localStorage
function cargarCarrito() {
    const carritoGuardado = localStorage.getItem('carritoMates');
    if (carritoGuardado) {
        carrito = JSON.parse(carritoGuardado);
        actualizarCarrito();
    }
}

// Función para mostrar/ocultar el carrito
function toggleCarrito() {
    const carritoModal = document.getElementById('carrito-modal');
    if (carritoModal) {
        carritoModal.style.display = carritoModal.style.display === 'block' ? 'none' : 'block';
    }
}

// Función para inicializar el carrito
function inicializarCarrito() {
    // Crear elementos del carrito si no existen
    if (!document.getElementById('carrito-widget')) {
        crearInterfazCarrito();
    }
    
    // Asignar eventos a los botones de comprar
    const botonesComprar = document.querySelectorAll('article button');
    botonesComprar.forEach((boton, index) => {
        const productos_ids = ['calabaza', 'algarrobo', 'alpaca', 'kit'];
        const productoId = productos_ids[index];
        
        boton.onclick = function() {
            agregarAlCarrito(productoId);
        };
    });
    
    // Cargar carrito guardado
    cargarCarrito();
}

// Función para crear la interfaz del carrito
function crearInterfazCarrito() {
    // Widget del carrito en el header
    const header = document.querySelector('header');
    const carritoWidget = document.createElement('div');
    carritoWidget.id = 'carrito-widget';
    carritoWidget.innerHTML = `
        <button onclick="toggleCarrito()" class="btn-carrito">
            🛒 Carrito <span id="contador-carrito">0</span>
        </button>
    `;
    header.appendChild(carritoWidget);
    
    // Modal del carrito
    const carritoModal = document.createElement('div');
    carritoModal.id = 'carrito-modal';
    carritoModal.innerHTML = `
        <div class="carrito-contenido">
            <div class="carrito-header">
                <h3>🛒 Tu Carrito</h3>
                <button onclick="toggleCarrito()" class="btn-cerrar">✕</button>
            </div>
            <div id="lista-carrito"></div>
            <div id="total-carrito"></div>
            <div class="carrito-acciones">
                <button onclick="vaciarCarrito()" class="btn-vaciar">Vaciar Carrito</button>
                <button onclick="finalizarCompra()" class="btn-comprar">Finalizar Compra 🧉</button>
            </div>
        </div>
    `;
    document.body.appendChild(carritoModal);
}

// Inicializar cuando la página carga
document.addEventListener('DOMContentLoaded', function() {
    inicializarCarrito();
    
    // Agregar smooth scroll a los enlaces del menú
    document.querySelectorAll('nav a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Cerrar carrito al hacer clic fuera
document.addEventListener('click', function(e) {
    const carritoModal = document.getElementById('carrito-modal');
    const carritoWidget = document.getElementById('carrito-widget');
    
    if (carritoModal && carritoModal.style.display === 'block') {
        if (!carritoModal.contains(e.target) && !carritoWidget.contains(e.target)) {
            carritoModal.style.display = 'none';
        }
    }
});

// Función de búsqueda simple (bonus)
function buscarProductos(termino) {
    const articulos = document.querySelectorAll('#productos article');
    
    articulos.forEach(articulo => {
        const texto = articulo.textContent.toLowerCase();
        if (texto.includes(termino.toLowerCase())) {
            articulo.style.display = 'block';
        } else {
            articulo.style.display = 'none';
        }
    });
}