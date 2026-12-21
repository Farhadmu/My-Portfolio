type IconProps = { className?: string };

export function JavaScriptIcon({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <rect width="24" height="24" rx="4" fill="#F7DF1E" />
      <path
        d="M6.7 19.3l1.6-.98c.31.55.59 1.02 1.27 1.02.65 0 1.06-.25 1.06-1.25v-6.75h1.98v6.78c0 2.06-1.21 3-2.97 3-1.59 0-2.51-.82-2.94-1.82zm7.05-.21l1.6-.93c.42.69.97 1.2 1.94 1.2.81 0 1.33-.41 1.33-.97 0-.68-.54-.92-1.44-1.31l-.5-.21c-1.43-.61-2.38-1.37-2.38-2.99 0-1.49 1.13-2.62 2.91-2.62 1.26 0 2.17.44 2.83 1.59l-1.55 1c-.34-.61-.71-.85-1.28-.85-.58 0-.95.37-.95.85 0 .6.37.84 1.22 1.21l.5.21c1.69.72 2.64 1.46 2.64 3.12 0 1.79-1.41 2.77-3.3 2.77-1.85 0-3.04-.88-3.63-2.06z"
        fill="#0F172A"
      />
    </svg>
  );
}

export function TypeScriptIcon({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <rect width="24" height="24" rx="4" fill="#3178C6" />
      <path
        d="M13.2 12.6H10.7v8.2H8.6v-8.2H6.1V10.8h7.1v1.8zm1.1 5.9c.52.34 1.3.67 2.25.67.97 0 1.5-.38 1.5-.97 0-.55-.42-.85-1.51-1.27-1.55-.57-2.46-1.36-2.46-2.68 0-1.53 1.26-2.63 3.24-2.63.94 0 1.66.2 2.16.46l-.48 1.68c-.35-.19-.94-.44-1.69-.44-.85 0-1.28.4-1.28.86 0 .54.47.81 1.61 1.25 1.54.6 2.36 1.41 2.36 2.72 0 1.54-1.2 2.73-3.44 2.73-1.02 0-1.99-.26-2.55-.59l.39-1.69z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function CppIcon({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M12 1.5L21 6.7v10.6L12 22.5 3 17.3V6.7L12 1.5z" fill="#00599C" />
      <path
        d="M12 15.8a3.8 3.8 0 1 1 2.9-6.25l1.6-1A5.7 5.7 0 1 0 16.5 15.5l-1.6-.95a3.78 3.78 0 0 1-2.9 1.25z"
        fill="#FFFFFF"
      />
      <path d="M16.2 11.4h.9v-.9h.8v.9h.9v.8h-.9v.9h-.8v-.9h-.9v-.8zm3.1 0h.9v-.9h.8v.9h.9v.8h-.9v.9h-.8v-.9h-.9v-.8z" fill="#FFFFFF" />
    </svg>
  );
}

export function CIcon({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M12 1.5L21 6.7v10.6L12 22.5 3 17.3V6.7L12 1.5z" fill="#283593" />
      <path
        d="M12.2 16.1a4.1 4.1 0 1 1 3.1-6.75l1.8-1.1a6.2 6.2 0 1 0 0 7.5l-1.8-1.1a4.08 4.08 0 0 1-3.1 1.45z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function ReactIcon({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <circle cx="12" cy="12" r="2.1" fill="#00D8FF" />
      <g stroke="#00D8FF" strokeWidth="1.35" fill="none">
        <ellipse cx="12" cy="12" rx="10" ry="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
      </g>
    </svg>
  );
}

export function NextjsIcon({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <circle cx="12" cy="12" r="11" fill="#09090B" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
      <path
        d="M8.5 16.5V7.5h1.6l6.7 8.9V7.5h1.5v9h-1.6l-6.7-8.9v8.9H8.5z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function TailwindIcon({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12z"
        fill="#06B6D4"
      />
    </svg>
  );
}

export function HtmlCssIcon({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M4 3l1.45 16.2L12 21l6.55-1.8L20 3H4z" fill="#E34F26" />
      <path d="M12 4.3v15.3l5.3-1.47L18.4 4.3H12z" fill="#EF652A" />
      <path
        d="M7.2 7.5h9.6l-.2 2H9.4l.2 2h6.8l-.5 5.4L12 18l-3.9-1.1-.25-2.8h2l.14 1.4 2.01.55 2-.55.22-2.2H7.75L7.2 7.5z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function MotionIcon({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <rect width="24" height="24" rx="6" fill="#0F0A1E" />
      <path d="M6 6h12v4.5H12L6 6zm0 4.5h6l6 4.5H6v-4.5zm0 4.5h6v4.5L6 15z" fill="#EC4899" />
    </svg>
  );
}

export function ShadcnIcon({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <rect width="24" height="24" rx="6" fill="#18181B" />
      <path
        d="M17.5 11.5L11.5 17.5M16 6.5L6.5 16"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TanStackIcon({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <circle cx="12" cy="12" r="10.5" fill="#FF4154" />
      <path
        d="M7 9.5h10M12 9.5v8M8.5 13.5c1.2-.8 2.3-1 3.5-1s2.3.2 3.5 1"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function NodejsIcon({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M12 2l8.66 5v10L12 22l-8.66-5V7L12 2z" fill="#339933" />
      <path
        d="M12 7.5a4.5 4.5 0 1 0 3.9 6.75l-1.5-.87A2.75 2.75 0 1 1 12 9.25c1.05 0 1.97.59 2.43 1.45H12v1.7h4.45c.03-.23.05-.46.05-.7A4.5 4.5 0 0 0 12 7.5z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function ExpressIcon({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <rect width="24" height="24" rx="6" fill="#1E293B" />
      <text
        x="12"
        y="15.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="10"
        fontWeight="700"
        fontFamily="ui-monospace, monospace"
      >
        ex
      </text>
    </svg>
  );
}

export function FastApiIcon({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <circle cx="12" cy="12" r="10.5" fill="#009688" />
      <path d="M13 5.5L7.5 13h4.2l-.7 5.5L16.5 11h-4.2l.7-5.5z" fill="#FFFFFF" />
    </svg>
  );
}

export function JwtIcon({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <circle cx="12" cy="12" r="10.5" fill="#111827" />
      <path d="M12 4.5v5M12 14.5v5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      <path d="M5.5 8.2l4.3 2.5M14.2 13.3l4.3 2.5" stroke="#00F2E6" strokeWidth="2" strokeLinecap="round" />
      <path d="M18.5 8.2l-4.3 2.5M9.8 13.3l-4.3 2.5" stroke="#D63AFF" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function StripeIcon({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <rect width="24" height="24" rx="6" fill="#635BFF" />
      <path
        d="M11.1 9.6c0-.72.6-1 1.58-1 1.4 0 3.16.42 4.56 1.18V6.1c-1.52-.6-3.03-.85-4.56-.85-3.73 0-6.21 1.95-6.21 5.21 0 5.07 6.99 4.26 6.99 6.45 0 .85-.74 1.13-1.78 1.13-1.54 0-3.51-.63-5.07-1.48v3.72c1.73.74 3.48 1.06 5.07 1.06 3.82 0 6.45-1.89 6.45-5.19-.02-5.48-7.03-4.5-7.03-6.55z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function MongoDbIcon({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        d="M12.3 2.2c-.2-.25-.4-.25-.6 0C9.7 5.2 6.8 8.3 6.8 13c0 3.5 2.1 6.4 4.8 7.6v2.1h.8v-2.1c2.7-1.2 4.8-4.1 4.8-7.6 0-4.7-2.9-7.8-4.9-10.8z"
        fill="#47A248"
      />
      <path d="M12 4.6v15.9c-.25-.1-.4-.2-.4-.2V4.6h.4z" fill="#B8E986" opacity="0.65" />
    </svg>
  );
}

export function PostgresIcon({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <circle cx="12" cy="12" r="10.5" fill="#336791" />
      <path
        d="M8.5 8.5c0-1.6 1.5-2.7 3.5-2.7s3.5 1.1 3.5 2.7v4.4c0 1.3-.8 2.2-2 2.4v2.9c0 .7-.5 1.2-1.2 1.2s-1.2-.5-1.2-1.2v-2.9c-1.4-.2-2.6-1.1-2.6-2.4V8.5z"
        fill="#FFFFFF"
      />
      <circle cx="10.6" cy="9.5" r="0.8" fill="#336791" />
      <circle cx="13.4" cy="9.5" r="0.8" fill="#336791" />
    </svg>
  );
}

export function FirebaseIcon({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M5.5 17.8L8.3 3.8c.15-.65.95-.8 1.3-.25l2.5 4.4-6.6 9.85z" fill="#FFA000" />
      <path d="M5.5 17.8l7.4-11.2c.35-.5 1.1-.45 1.4.1l1.2 2.3-10 8.8z" fill="#F57C00" />
      <path d="M5.5 17.8l10.2-9.5c.45-.4 1.2-.15 1.3.45l1.5 9.05-6.5 3.7-6.5-3.7z" fill="#FFCA28" />
    </svg>
  );
}

export function GitBrandIcon({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        d="M21.6 10.9L13.1 2.4a1.5 1.5 0 0 0-2.12 0L9.16 4.22l2.23 2.23a1.78 1.78 0 0 1 2.26 2.27l2.15 2.15a1.78 1.78 0 1 1-1.07 1l-2-2v5.27a1.78 1.78 0 1 1-1.46-.05V9.73a1.78 1.78 0 0 1-.97-2.33L8.1 5.28 2.4 10.98a1.5 1.5 0 0 0 0 2.12l8.5 8.5a1.5 1.5 0 0 0 2.12 0l8.58-8.58a1.5 1.5 0 0 0 0-2.12z"
        fill="#F05032"
      />
    </svg>
  );
}

export function VsCodeIcon({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        d="M17.5 2.5L9.2 10.1 4.8 6.8 3 7.8v8.4l1.8 1 4.4-3.3 8.3 7.6 3.5-1.7V4.2l-3.5-1.7zm-.2 5.2v8.6L12.1 12l5.2-4.3z"
        fill="#007ACC"
      />
    </svg>
  );
}

export function LinuxIcon({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <circle cx="12" cy="12" r="10.5" fill="#111827" />
      <path
        d="M12 4.5c-2.2 0-3.7 1.8-3.7 4.4 0 1.4-.9 3-1.4 4.5-.5 1.6.1 3.3 1.4 4.1 1 .6 2.3.9 3.7.9s2.7-.3 3.7-.9c1.3-.8 1.9-2.5 1.4-4.1-.5-1.5-1.4-3.1-1.4-4.5 0-2.6-1.5-4.4-3.7-4.4z"
        fill="#FFFFFF"
      />
      <circle cx="10.5" cy="8.3" r="0.7" fill="#111827" />
      <circle cx="13.5" cy="8.3" r="0.7" fill="#111827" />
      <path d="M10.5 10c1 .7 2 .7 3 0l-1.5 1.3L10.5 10z" fill="#F59E0B" />
      <ellipse cx="9.2" cy="18.3" rx="1.9" ry="0.9" fill="#F59E0B" />
      <ellipse cx="14.8" cy="18.3" rx="1.9" ry="0.9" fill="#F59E0B" />
    </svg>
  );
}

export function VercelIcon({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <circle cx="12" cy="12" r="10.5" fill="#09090B" />
      <path d="M12 6.5l6 10.5H6l6-10.5z" fill="#FFFFFF" />
    </svg>
  );
}

export function FigmaIcon({ className = "size-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M8.5 3h3.5v6H8.5a3 3 0 0 1 0-6z" fill="#F24E1E" />
      <path d="M12 3h3.5a3 3 0 0 1 0 6H12V3z" fill="#FF7262" />
      <path d="M8.5 9H12v6H8.5a3 3 0 0 1 0-6z" fill="#A259FF" />
      <circle cx="15" cy="12" r="3" fill="#1ABCFE" />
      <path d="M8.5 15H12v3a3 3 0 1 1-3.5-3z" fill="#0ACF83" />
    </svg>
  );
}
