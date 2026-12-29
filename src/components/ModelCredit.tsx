import { modelLabel } from '../services/models'

export function ModelCredit({
  by,
  legacy,
  generated = false,
}: {
  by?: string
  legacy?: string
  generated?: boolean
}) {
  const name = by || (legacy && legacy !== 'openrouter/free' ? modelLabel(legacy) : '')
  return (
    <small className="model-credit">
      {name
        ? `${generated ? 'Generado' : 'Verificado'} por ${name}`
        : 'Análisis anterior · modelo no registrado'}
    </small>
  )
}
