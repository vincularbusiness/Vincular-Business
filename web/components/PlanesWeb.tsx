'use client';
import { useEffect, useRef } from 'react';
import { montarPlanes } from '@/lib/planes-web';

/** Los mismos planes de la portada, para usar en otras páginas. */
export function PlanesWeb({ origen }: { origen?: string }) {
  const per = useRef<HTMLDivElement>(null);
  const caja = useRef<HTMLDivElement>(null);
  useEffect(() => { if (per.current && caja.current) montarPlanes(per.current, caja.current, origen); }, [origen]);
  return (<><div className="v-per" ref={per} /><div className="esc4" ref={caja} /></>);
}
