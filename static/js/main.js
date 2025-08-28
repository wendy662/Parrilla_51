(() => {
  const $ = (id) => document.getElementById(id);

  
  const sidebar = $('sidebar');
  const menuIcon = document.querySelector('.btn i.bi-list');
  if (menuIcon && sidebar) {
    menuIcon.addEventListener('click', () => { sidebar.style.width = '250px'; });
    document.addEventListener('click', (e) => {
      const inside = sidebar.contains(e.target);
      const isBtn = e.target.closest('.btn');
      if (!inside && !isBtn) sidebar.style.width = '0';
    });
  }

  
  const show = (id) => { const el = $(id); if (el) el.style.display = 'block'; };
  const hide = (id) => { const el = $(id); if (el) el.style.display = 'none'; };

  
  $('btn-menu')?.addEventListener('click', (e) => {
    e.preventDefault();
    show('Carta_menu'); hide('form-reservas'); hide('seccion-pedidos'); hide('confirmacion-reserva'); hide('seccion-hero');
    if (sidebar) sidebar.style.width = '0';
  });

  $('btn-reservas')?.addEventListener('click', (e) => {
    e.preventDefault();
    show('form-reservas'); hide('Carta_menu'); hide('seccion-pedidos'); hide('confirmacion-reserva'); hide('seccion-hero');
    if (sidebar) sidebar.style.width = '0';
  });

  $('btn-pedidos')?.addEventListener('click', (e) => {
    e.preventDefault();
    show('seccion-pedidos'); hide('Carta_menu'); hide('form-reservas'); hide('confirmacion-reserva'); hide('seccion-hero');
    if (sidebar) sidebar.style.width = '0';
  });

  
  $('formulario-reservas')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = $('nombre');
    const documento = $('documento');
    const celular = $('celular');

    const rxNombre = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
    const rxNumero = /^[0-9]+$/;
    const rxCel = /^[0-9]{10}$/;

    if (!rxNombre.test(nombre.value)) { alert('El nombre solo debe contener letras y espacios.'); nombre.focus(); return; }
    if (!rxNumero.test(documento.value)) { alert('El documento solo debe contener números.'); documento.focus(); return; }
    if (!rxCel.test(celular.value)) { alert('El celular debe tener exactamente 10 números.'); celular.focus(); return; }

    const personas = $('personas').value;
    const fh = $('fecha-hora').value;
    const d = new Date(fh);
    const f = d.toLocaleDateString('es-ES', { day:'numeric', month:'long' });
    const h = d.toLocaleTimeString('es-ES', { hour:'numeric', minute:'2-digit', hour12:true });

    $('nombre-usuario').textContent = nombre.value;
    $('resumen-personas').textContent = personas;
    $('resumen-fecha').textContent = f;
    $('resumen-hora').textContent = h;

    hide('form-reservas'); show('confirmacion-reserva');
  });

  function finalizarReserva() { location.reload(); }
  window.finalizarReserva = finalizarReserva; 

  
  const state = { carrito: [] };

  function agregarProducto(nombre, precio) {
    const item = state.carrito.find(p => p.nombre === nombre);
    if (item) item.cantidad += 1;
    else state.carrito.push({ nombre, precio: Number(precio), cantidad: 1 });
    actualizarCarrito();
  }
  window.agregarProducto = agregarProducto; 

  function cambiarCantidad(i, delta) {
    const it = state.carrito[i];
    if (!it) return;
    it.cantidad += delta;
    if (it.cantidad <= 0) state.carrito.splice(i, 1);
    actualizarCarrito();
  }
  window.cambiarCantidad = cambiarCantidad;

  function eliminarProducto(i) {
    state.carrito.splice(i, 1);
    actualizarCarrito();
  }
  window.eliminarProducto = eliminarProducto;

  function actualizarCarrito() {
    const tbody = $('carrito-body');
    const totalEl = $('total-carrito');
    if (!tbody || !totalEl) return;

    tbody.innerHTML = '';
    let total = 0;

    state.carrito.forEach((p, i) => {
      const sub = p.precio * p.cantidad;
      total += sub;

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${p.nombre}</td>
        <td>
          <button class="btn btn-sm btn-outline-secondary" onclick="cambiarCantidad(${i}, -1)">-</button>
          <span class="mx-2">${p.cantidad}</span>
          <button class="btn btn-sm btn-outline-secondary" onclick="cambiarCantidad(${i}, 1)">+</button>
        </td>
        <td>${p.precio.toLocaleString()} COP</td>
        <td>${sub.toLocaleString()} COP</td>
        <td><button class="btn btn-danger btn-sm" onclick="eliminarProducto(${i})">❌</button></td>
      `;
      tbody.appendChild(tr);
    });

    totalEl.textContent = total.toLocaleString();

   
    const lista = $('lista-carrito');
    const totalViejo = $('total');
    if (lista && totalViejo) {
      lista.innerHTML = '';
      state.carrito.forEach(p => {
        const li = document.createElement('li');
        li.textContent = `${p.nombre} x${p.cantidad} - ${(p.precio * p.cantidad).toLocaleString()} COP`;
        lista.appendChild(li);
      });
      totalViejo.textContent = total.toLocaleString();
    }
  }

 
  document.querySelector('#carritoModal .btn.btn-success')?.addEventListener('click', () => {
    if (state.carrito.length === 0) { alert('Tu carrito está vacío ❌'); return; }
    const total = state.carrito.reduce((s, p) => s + p.precio * p.cantidad, 0);
    alert('✅ Pedido confirmado. Total: ' + total.toLocaleString() + ' COP');
    state.carrito = [];
    actualizarCarrito();
    
  });
})();
