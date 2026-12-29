/**
 * Patrón gráfico Encuentro (motivo topográfico de Tinku Cobalt)
 * Derivado de https://design.tinkulabs.com/images/encuentro/cobalto.svg
 * Para uso decorativo en placas editoriales Cobalt (--primary) con trazo Sillar (--sillar).
 */
export function EncuentroPattern({ className = '' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1000 600"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 274 196 C 403 196 417 280 500 280 S 597 196 726 196 A 104 104 0 0 1 726 404 C 597 404 583 320 500 320 S 403 404 274 404 A 104 104 0 0 1 274 196 Z" />
        <path d="M 274 175 C 403 175 417 263 500 263 S 597 175 726 175 A 125 125 0 0 1 726 425 C 597 425 583 337 500 337 S 403 425 274 425 A 125 125 0 0 1 274 175 Z" />
        <path d="M 274 154 C 403 154 417 246 500 246 S 597 154 726 154 A 146 146 0 0 1 726 446 C 597 446 583 354 500 354 S 403 446 274 446 A 146 146 0 0 1 274 154 Z" />
        <path d="M 274 133 C 403 133 417 229 500 229 S 597 133 726 133 A 167 167 0 0 1 726 467 C 597 467 583 371 500 371 S 403 467 274 467 A 167 167 0 0 1 274 133 Z" />
        <path d="M 274 112 C 403 112 417 212 500 212 S 597 112 726 112 A 188 188 0 0 1 726 488 C 597 488 583 388 500 388 S 403 488 274 488 A 188 188 0 0 1 274 112 Z" />
        <path d="M 274 91 C 403 91 417 195 500 195 S 597 91 726 91 A 209 209 0 0 1 726 509 C 597 509 583 405 500 405 S 403 509 274 509 A 209 209 0 0 1 274 91 Z" />
        <path d="M 274 70 C 403 70 417 178 500 178 S 597 70 726 70 A 230 230 0 0 1 726 530 C 597 530 583 422 500 422 S 403 530 274 530 A 230 230 0 0 1 274 70 Z" />
        <path d="M 274 49 C 403 49 417 161 500 161 S 597 49 726 49 A 251 251 0 0 1 726 551 C 597 551 583 439 500 439 S 403 551 274 551 A 251 251 0 0 1 274 49 Z" />
        <path d="M 274 28 C 403 28 417 144 500 144 S 597 28 726 28 A 272 272 0 0 1 726 572 C 597 572 583 456 500 456 S 403 572 274 572 A 272 272 0 0 1 274 28 Z" />
      </g>
    </svg>
  )
}
