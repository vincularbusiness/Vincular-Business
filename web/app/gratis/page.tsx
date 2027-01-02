import type { Metadata } from 'next';
import '../home.css';
import { Icono, Logo } from '@/components/Icono';
import { CONTACTO, wa } from '@/lib/sitio';

// Punto de venta gratis: se usa en el navegador. El instalado (pago único) lo hacemos nosotros; el precio no se publica.
export const metadata: Metadata = {
  title: 'Punto de venta gratis',
  description: 'VB Punto de Venta gratis: vendé, controlá tu stock y tu caja desde el navegador. Sin tarjeta y sin instalar nada.',
  alternates: { canonical: '/gratis' },
};

const APP = '/gratis/usar';
const WA_INSTALAR = wa('Hola! Quiero que me instalen VB Punto de Venta en mi computadora (pago único). Mi negocio es: ');

const INCLUYE = [
  'Venta rápida con buscador, lector y teclas F1–F12',
  'Efectivo con vuelto, débito, crédito y transferencia',
  'Caja con apertura, arqueo y cierre',
  'Stock por unidad o por kilo, con aviso de mínimo',
  'Clientes con fiado y cuenta corriente',
  'Ticket para impresora térmica',
  'Reportes del día, la semana y el mes',
  'Importás tus productos desde Excel',
];

const PREG = [
  { p: '¿Es gratis de verdad?', r: 'Sí. El punto de venta en el navegador es gratis y sin tarjeta. No tiene vencimiento ni límite de productos o ventas. Al empezar te pedimos tu nombre y tu WhatsApp para darte soporte. Creás tu usuario con correo y clave para entrar, y queda guardado en tu equipo.' },
  { p: '¿Dónde quedan mis datos?', r: 'Tus ventas, productos y clientes quedan en tu computadora, dentro del navegador. A nosotros sólo nos llegan tu nombre, tu WhatsApp, el negocio y el rubro.' },
  { p: '¿Qué pasa si borro el historial o cambio de computadora?', r: 'Si no guardaste una copia, los datos se pierden. Desde Configuración podés guardar una copia de seguridad y abrirla en otro equipo. El respaldo automático en la nube viene con los planes del Sistema Vincular Business.' },
  { p: '¿Qué cubre la instalación de pago único?', r: 'Vamos a tu negocio, lo instalamos como programa en tu computadora, cargamos tus productos desde la lista que nos pases, configuramos la impresora y el lector, te enseñamos a usarlo y hacemos la primera copia de seguridad con vos. Incluye 30 días de consultas por WhatsApp. Se paga una sola vez, sin abono.' },
  { p: '¿Necesita internet?', r: 'Sólo para abrirlo la primera vez desde la web. Después funciona sin conexión. La versión instalada no necesita internet nunca.' },
  { p: '¿Hace factura electrónica?', r: 'No: el ticket es un comprobante interno. La factura electrónica ARCA está en el Sistema Vincular Business.' },
  { p: '¿Puedo pasarme después al sistema completo?', r: 'Sí. Pasamos tus productos y ventas desde tu copia de seguridad: no empezás de cero.' },
];

export default function Gratis() {
  return (
    <>
      <header className="top">
        <div className="wrap top-in">
          <a href="/" aria-label="Vincular Business, ir al inicio"><Logo /></a>
          <div className="top-acc">
            <a className="btn btn-sec btn-chico" href="/">Volver al inicio</a>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero">
          <div className="wrap angosto" style={{ textAlign: 'center' }}>
            <h1>Tu punto de venta, <em>gratis.</em></h1>
            <p className="lead" style={{ marginInline: 'auto' }}>Vendé, controlá tu stock y tu caja desde el navegador. Empezás en un minuto y no necesitás instalar nada.</p>
            <div className="ctas" style={{ justifyContent: 'center' }}>
              <a className="btn btn-pri" href={APP} target="_blank" rel="noopener"><Icono n="play" />Usarlo ahora gratis</a>
              <a className="btn btn-sec" href="#como">Cómo empezar</a>
            </div>
            <p className="micro">Creás tu usuario, cargás tus productos y vendés. Computadora o celular, con Chrome o Edge.</p>
          </div>
        </section>

        <section className="sec free-p" id="como">
          <div className="wrap">
            <div className="sec-head"><h2>Empezás en <em>tres pasos</em></h2></div>
            <ol className="pasos">
              <li><span>1</span><div><h3>Abrilo</h3><p>Tocá «Usarlo ahora gratis». Se abre en el navegador, sin instalar nada. Completás los datos de tu negocio, creás tu usuario y listo.</p></div></li>
              <li><span>2</span><div><h3>Cargá tus productos</h3><p>Uno por uno o todos juntos desde una planilla de Excel.</p></div></li>
              <li><span>3</span><div><h3>Abrí la caja y vendé</h3><p>Poné el efectivo inicial, buscá o escaneá el producto y tocá Cobrar. Cada tanto, guardá una copia desde Configuración.</p></div></li>
            </ol>
          </div>
        </section>

        <section className="sec alt free-c">
          <div className="wrap">
            <div className="free-g">
              <div className="demo lista">
                <h2>Qué <em>incluye</em></h2>
                <ul>{INCLUYE.map((x) => <li key={x}><Icono n="check" />{x}</li>)}</ul>
              </div>
              <div className="free-d">
                <div className="demo lista">
                  <h3>¿Lo querés instalado en tu computadora?</h3>
                  <p>Vamos a tu negocio, cargamos tus productos, configuramos impresora y lector, y te enseñamos a usarlo. Pago único, sin abono. El precio, por WhatsApp.</p>
                  <a className="btn btn-pri btn-block" href={WA_INSTALAR} target="_blank" rel="noopener noreferrer">Que me lo instalen<Icono n="arrow" /></a>
                </div>
                <div className="demo lista">
                  <h3>¿Necesitás más?</h3>
                  <p>Factura ARCA, tienda online, Club de clientes, varias cajas y respaldo en la nube. Pasás con tus productos y ventas.</p>
                  <a className="btn btn-sec btn-block" href="/#planes">Conocer el sistema completo<Icono n="arrow" /></a>
                </div>
              </div>
            </div>
            <details className="faq-todas" id="faq">
              <summary><span className="btn btn-sec">Preguntas frecuentes</span></summary>
              <div className="faq">{PREG.map((q) => <details key={q.p}><summary>{q.p}</summary><p>{q.r}</p></details>)}</div>
            </details>
          </div>
        </section>
      </main>

      <footer className="pie">
        <div className="wrap pie-fin">© {new Date().getFullYear()} Vincular Business · {CONTACTO.ciudad} · <a href="/legal">Información legal</a></div>
      </footer>
    </>
  );
}
