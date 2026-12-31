"""Genera el panel de la cartera del punto de venta gratis (web/public/cartera/index.html) desde tools/free/cartera.src.html.
Uso: python3 tools/pdv_nube.py https://<ref>.supabase.co <publishable-key>
El punto de venta (web/public/pdv/index.html y web/public/gratis/) YA NO se edita acá: sale de la fuente única,
AlmacenRAVE/tools/clientes/armar-free.sh, y trae su respaldo en la nube adentro. tools/free/pdv-v1.html es la versión anterior (para probar el pasaje de datos)."""
import sys,pathlib
T=pathlib.Path(__file__).resolve().parent;W=T.parent/'web/public';url,key=sys.argv[1].rstrip('/'),sys.argv[2]
c=(T/'free/cartera.src.html').read_text(encoding='utf8').replace('__VB_SUPABASE_URL__',url).replace('__VB_SUPABASE_KEY__',key)
(W/'cartera').mkdir(exist_ok=True);(W/'cartera/index.html').write_text(c,encoding='utf8');print('ok cartera')
