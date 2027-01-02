// Planes y períodos que se ven en la portada y en /gratis. Si cambian, tocar también free-b-venta.js (ver claude/FREE_RESPALDO_NUBE.md).
import { wa } from './sitio';

type Plan = [nombre: string, lema: string, precio: number, titulo: string, incluye: string[]];
export const PLANES_WEB: Plan[] = [
 [
  "Base",
  "Ordená tu negocio",
  62500,
  "Incluye",
  [
   "Punto de venta, lector y balanza",
   "Caja y su control, stock, compras y proveedores",
   "Clientes, sellos y cupones, fiado y factura ARCA",
   "Informes de ventas y calendario",
   "Funciona sin internet y sin luz",
   "Usuarios con permisos y auditoría"
  ]
 ],
 [
  "Crecer",
  "Sumá un canal",
  87500,
  "Todo Base, y además",
  [
   "1 módulo a elección: Club completo, equipo, logística, tienda online o paquete de tu rubro",
   "Listas de precios y costos en dólares",
   "Producción con receta",
   "Toma de inventario con el celular"
  ]
 ],
 [
  "Pro",
  "Manejalo con datos",
  119000,
  "Todo Crecer, y además",
  [
   "3 módulos a elección en total",
   "Finanzas y cartera de cheques",
   "Turnos automáticos por WhatsApp",
   "Cartelera TV y estudio de diseño",
   "Sistema personalizado de tu rubro"
  ]
 ],
 [
  "Total",
  "Todo el sistema",
  175000,
  "Todo Pro, y además",
  [
   "Todos los módulos",
   "Asistente con IA por voz y escrito",
   "Lee facturas de proveedores con IA",
   "Contabilidad completa y bots",
   "Prioridad en soporte"
  ]
 ]
];
export const PERIODOS_WEB: [nombre: string, descuento: number, meses: number][] = [['2 años', 0.25, 24], ['Anual', 0.2, 12], ['Semestral', 0.1, 6], ['Trimestral', 0.05, 3], ['Mensual', 0, 1]];

const fm = (n: number) => '$ ' + Math.round(n).toLocaleString('es-AR');

/** Dibuja el selector de período y las tarjetas. En el celular lo que incluye cada plan se abre al tocar (el recomendado ya viene abierto). */
export function montarPlanes(per: HTMLElement, caja: HTMLElement, origen = '') {
  const abierto = new Set([2]);
  const celu = window.matchMedia('(max-width:640px)').matches;
  const pintar = (k: number) => {
    [...per.children].forEach((b, j) => { b.classList.toggle('on', j === k); b.setAttribute('aria-pressed', String(j === k)); });
    const [nom, d, m] = PERIODOS_WEB[k];
    caja.innerHTML = PLANES_WEB.map((p, i) => {
      const mes = p[2] * (1 - d);
      const msg = wa(`Hola!${origen} Quiero el plan ${p[0]} de Vincular Business (pago ${nom.toLowerCase()}). Mi negocio es: `);
      return `<article class="e4${i === 2 ? ' hot' : ''}">${i === 2 ? '<span class="tg">Recomendado</span>' : ''}<span class="v-n">${i + 1}</span><h3>${p[0]}</h3><p class="lema">${p[1]}</p>` +
        `<div class="pbox"><div class="pm">${fm(mes)}<span> /mes</span></div><div class="was">${d ? `<s>${fm(p[2])}</s> mes a mes` : '&nbsp;'}</div><div class="pt">${m === 1 ? 'Se paga por mes' : `Total ${fm(mes * m)} por ${m} meses`}</div></div>` +
        `<details data-i="${i}"${!celu || abierto.has(i) ? ' open' : ''}><summary class="sm">${p[3]}</summary><ul>${p[4].map((x) => `<li>${x}</li>`).join('')}</ul></details>` +
        `<a class="v-btn ${i === 2 ? 'p' : 's'} e4-b" href="${msg}" target="_blank" rel="noopener noreferrer">Quiero este plan</a></article>`;
    }).join('');
    caja.querySelectorAll('details').forEach((x) => x.addEventListener('toggle', () => { const i = Number(x.dataset.i); if (x.open) abierto.add(i); else abierto.delete(i); }));
  };
  per.innerHTML = '';
  PERIODOS_WEB.forEach((p, k) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = `<b>${p[0]}</b><small>${p[1] ? '−' + p[1] * 100 + '%' : 'sin dto.'}</small>`;
    b.onclick = () => pintar(k);
    per.appendChild(b);
  });
  pintar(0);
}
