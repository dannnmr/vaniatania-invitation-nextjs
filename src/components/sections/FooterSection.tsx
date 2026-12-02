'use client';

import Image from 'next/image';
import { DannysCard } from "@/components/DannysCard";
interface FooterProps {
  data: any;
  theme: any;
}

/**
 * Sección de pie de página (Footer).
 */
export function FooterSection({ data, theme }: FooterProps) {
  const quinceañeraName = data?.hero?.title || "Tania & Vania";

  return (
    <footer
      style={{
        backgroundColor: '#FFFFFF',
        padding: '1rem clamp(1.5rem, 4vw, 3rem)',
        position: 'relative',
        overflow: 'hidden',        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
      }}
    >
      {/* Imagen de fondo de Nueva York */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        <Image 
          src={data.assets.decorations.footer}
          alt="NY Background Footer" 
          fill 
          sizes="100vw"
          className="object-cover" 
          style={{ objectPosition: 'bottom' }}
        />
        {/* Degradado negro para oscurecer y atenuar la imagen */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.1) 100%)' }} />
        {/* Degradado superior para fusionar con el fondo del proyecto */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '250px', background: 'linear-gradient(to bottom, #fdf4e2 0%, rgba(253, 244, 226, 0) 100%)', zIndex: 1 }} />
      </div>

      <div
        className="relative z-10 w-full max-w-[900px] flex flex-col md:flex-row items-center justify-between gap-10 text-center md:text-left"
      >
        {/* Lado izquierdo - Info de la Quinceañera */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span
              style={{
                fontFamily: 'var(--font-dm-mono)',
                fontSize: '0.7rem',
                color: theme.colors.black,
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                fontWeight: 700
              }}
            >
              Exclusive Pass
            </span>
            <div style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: theme.colors.rose }} />
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-pinyon)',
              fontSize: 'clamp(3.5rem, 8vw, 4.5rem)',
              color: theme.colors.gold,
              fontWeight: 400,
              lineHeight: 1.1,
              marginTop: '0.25rem',
              marginBottom: '0.25rem',
              userSelect: 'none'
            }}
          >
            {quinceañeraName}
          </h2>

          <p
            style={{
              fontFamily: 'var(--font-dm-mono)',
              fontSize: '0.65rem',
              color: theme.colors.black,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              fontWeight: 600,
              marginBottom: 5
            }}
          >
            No dejes que te lo cuenten!
          </p>
        </div>

        {/* Lado derecho - Contact Card del Diseñador */}
        <DannysCard contactHref="https://wa.me/59168183484?text=Hola%20Daniela!%20Me%20gustaría%20saber%20más%20sobre%20tus%20diseños%20de%20invitaciones%20digitales." ink="#fff" label="rgba(255,255,255,0.6)" surface="rgba(255,255,255,0.05)" border="rgba(255,255,255,0.2)" button="#fff" buttonText="#111" glass />
      </div>
    </footer>
  );
}
