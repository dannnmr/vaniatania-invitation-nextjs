import type { CSSProperties } from "react";

/**
 * Tarjeta de dannys al pie de la invitación (2026-12-02): logo con el sobre,
 * "¿Quieres una invitación como esta?", botón para escribir por WhatsApp y
 * enlace a la web para ver más diseños. Solo estilos en línea, así se ve
 * igual en cualquier invitación; los colores vienen de cada una.
 */
const LOGO =
  "https://res.cloudinary.com/dvaswskle/image/upload/f_png,w_240/dannys-web/brand/dannys-sobre";
const WEB = "https://dannys-invitations.danmr.com";

const fade = (color: string, percent: number) =>
  `color-mix(in srgb, ${color} ${percent}%, transparent)`;

export function DannysCard({
  contactHref,
  ink,
  label,
  surface = "#fff",
  border = "rgba(0,0,0,0.05)",
  button = ink,
  buttonText = "#fff",
  glass = false,
  style,
}: {
  /** /contacto (registra el toque y abre WhatsApp) o el enlace de WhatsApp. */
  contactHref: string;
  /** Color del texto y del logo. */
  ink: string;
  /** Color de "Digital Invitation Design". */
  label: string;
  surface?: string;
  border?: string;
  button?: string;
  buttonText?: string;
  /** Fondo translúcido con desenfoque (pies oscuros). */
  glass?: boolean;
  style?: CSSProperties;
}) {
  const pill: CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.4rem",
    padding: "0.65rem 0.75rem",
    borderRadius: "999px",
    fontSize: "0.72rem",
    fontWeight: 700,
    letterSpacing: "0.05em",
    textTransform: "uppercase",
    textDecoration: "none",
    whiteSpace: "nowrap",
  };
  return (
    <div
      style={{
        width: "100%",
        maxWidth: "24rem",
        // Espacio debajo: el botón flotante de la música no la tapa al final.
        marginBottom: "4.5rem",
        padding: "1rem 1.25rem",
        borderRadius: "1rem",
        border: `1px solid ${border}`,
        backgroundColor: surface,
        boxShadow: "0 1px 2px rgba(0,0,0,0.06)",
        textAlign: "left",
        ...(glass
          ? { backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)" }
          : {}),
        ...style,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        {/* Logo de dannys como máscara: toma el color de la invitación. */}
        <span
          role="img"
          aria-label="dannys"
          style={{
            display: "block",
            flexShrink: 0,
            height: "2.25rem",
            aspectRatio: "1200 / 654",
            backgroundColor: ink,
            maskImage: `url("${LOGO}")`,
            WebkitMaskImage: `url("${LOGO}")`,
            maskSize: "contain",
            WebkitMaskSize: "contain",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
            maskPosition: "center",
            WebkitMaskPosition: "center",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
          <span
            style={{
              fontFamily: "ui-monospace, monospace",
              fontSize: "0.5rem",
              fontWeight: 800,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: label,
            }}
          >
            Digital Invitation Design
          </span>
          <span
            style={{
              marginTop: "0.25rem",
              fontSize: "0.75rem",
              lineHeight: 1.3,
              color: ink,
              opacity: 0.75,
            }}
          >
            ¿Quieres una invitación como esta?
          </span>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "0.5rem",
          marginTop: "0.75rem",
        }}
      >
        <a
          // /contacto registra de qué invitación vino el toque y abre
          // WhatsApp. <a> plano, NO <Link>: el prefetch de Next contaría
          // toques falsos.
          href={contactHref}
          target="_blank"
          rel="nofollow noopener noreferrer"
          style={{ ...pill, backgroundColor: button, color: buttonText }}
        >
          <svg
            aria-hidden="true"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z" />
          </svg>
          Escribir
        </a>
        <a
          href={WEB}
          target="_blank"
          rel="noopener"
          style={{
            ...pill,
            border: `1px solid ${fade(ink, 35)}`,
            color: ink,
          }}
        >
          Ver diseños
          <svg
            aria-hidden="true"
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 17L17 7M9 7h8v8" />
          </svg>
        </a>
      </div>
    </div>
  );
}
