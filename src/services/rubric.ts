import { z } from 'zod'

export const categories = [
  'Mayúsculas',
  'Puntuación',
  'Ortografía',
  'Artículos',
  'Concordancia',
  'Tiempos verbales',
  'Preposiciones',
  'Orden de palabras',
  'Negación',
  'Vocabulario',
  'Naturalidad',
  'Comprensión',
  'Otros',
] as const
export const criteria = ['Significado', 'Gramática', 'Naturalidad', 'Vocabulario', 'Escritura']
export const limits = [35, 30, 15, 10, 10]
const points = (max: number) =>
  z.union([z.number(), z.string().regex(/^\d+$/).transform(Number)]).pipe(z.number().int().min(0).max(max))
const normalize = (value: string) => value.normalize('NFD').replace(/\p{M}/gu, '').trim().toLowerCase()
const category = z
  .string()
  .transform((value) => categories.find((name) => normalize(name) === normalize(value)) ?? 'Otros')
export const rubric = z
  .object({
    points: z.tuple([points(35), points(30), points(15), points(10), points(10)]),
    contradiction: z.union([z.boolean(), z.enum(['true', 'false']).transform((v) => v === 'true')]),
    errors: z
      .array(category)
      .nullish()
      .transform((list) => list ?? []),
    tipEs: z.string().trim().min(1),
  })
  .transform((value) => {
    const errors = new Set(value.errors)
    if (value.contradiction) errors.add('Comprensión')
    const score = Math.min(
      value.contradiction ? 59 : 100,
      value.points.reduce((sum, n) => sum + n, 0),
    )
    return { ...value, errors: [...errors], score }
  })
export type Rubric = z.infer<typeof rubric>
export function grade(item: { isGood: boolean; rubric?: Rubric }) {
  const n = item.rubric?.score
  if (n === undefined) return item.isGood ? 'Correcto' : 'Por mejorar'
  return n >= 95 ? 'Excelente' : n >= 85 ? 'Correcto' : n >= 60 ? 'Por mejorar' : 'Incorrecto'
}
export function frequentErrors(days: Iterable<{ errorCounts?: Record<string, number> }>) {
  const totals = new Map<string, number>()
  for (const day of days)
    for (const category of categories) {
      const count = day.errorCounts?.[category]
      if (count && Number.isSafeInteger(count) && count > 0)
        totals.set(category, (totals.get(category) ?? 0) + count)
    }
  return [...totals].sort((a, b) => b[1] - a[1])
}
export const gradingRules = `Evalúa con rigor y justicia ÚNICAMENTE lo que escribió el estudiante; nunca le atribuyas palabras ni errores de la respuesta de referencia. La referencia del curso es solo un ejemplo: acepta sinónimos, paráfrasis, contracciones y variantes válidas. En comprensión de lecturas en primera persona, acepta tanto primera persona ("I") como tercera persona ("the narrator/author/speaker/he/she/they"); en preguntas o referencias del curso, "the speaker" significa siempre el narrador de la lectura. En personalización respeta la consigna y la plantilla sin exigir datos del relato.
A1/A1+: oraciones básicas claras; A2/A2+: exige además tiempos y conectores adecuados; B1: precisión, coherencia y naturalidad.
rubric.points son puntos obtenidos (enteros en orden): significado y cumplimiento 0–35, gramática 0–30, naturalidad 0–15, vocabulario 0–10, ortografía/mayúsculas/puntuación 0–10. Marca contradiction=true y significado=0 (máximo final 59) SOLO si la respuesta contradice claramente la lectura o no responde a la pregunta; si responde la idea principal con un error parcial de detalle (por ejemplo, "every weekend" en vez de "every week" o "my desk" en vez de "the cables"), descuenta puntos en Significado/Vocabulario sin activar contradiction. Un error gramatical importante debe quedar por debajo de 85. Descuenta por mayúsculas y puntuación omitidas sin penalizar dos veces el mismo error.
En feedbackEs justifica las deducciones citando los errores reales del estudiante y sus correcciones. Distingue sugerencias opcionales. En tipEs explica la regla que recordar. En errors incluye solo categorías aplicables sin repetir entre: ${categories.join(', ')}. Sin errores: [].`
export const rubricShape = `"rubric":{"points":[35,30,15,10,10],"contradiction":false,"errors":[],"tipEs":"Regla breve en español"},`
