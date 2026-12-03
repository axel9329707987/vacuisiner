import 'server-only'
import Anthropic from '@anthropic-ai/sdk'
import { z } from 'zod'
import { env } from '@/lib/server'

export const llmEnabled = () => !!env('ANTHROPIC_API_KEY') || (!!env('OPENAI_API_KEY') && !!env('OPENAI_MODEL'))

/** Demande une réponse JSON conforme au schéma, puis la revérifie. */
export async function askJson<T>(schema: z.ZodType<T>, system: string, user: string): Promise<T> {
  const { $schema: _, ...jsonSchema } = z.toJSONSchema(schema) as Record<string, unknown>
  const text = env('ANTHROPIC_API_KEY') ? await anthropic(jsonSchema, system, user) : await openai(jsonSchema, system, user)
  return schema.parse(JSON.parse(text))
}

async function anthropic(schema: Record<string, unknown>, system: string, user: string): Promise<string> {
  const client = new Anthropic({ apiKey: env('ANTHROPIC_API_KEY'), timeout: 120_000, maxRetries: 1 })
  // Si le modèle décline à tort, l'API relaie la demande à un autre modèle.
  const res = await client.beta.messages.create({
    model: env('ANTHROPIC_MODEL') ?? 'claude-opus-5-5',
    max_tokens: 16000,
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    output_config: { effort: 'low', format: { type: 'json_schema', schema } },
    system,
    messages: [{ role: 'user', content: user }],
  })
  if (res.stop_reason !== 'end_turn') throw new Error(`Réponse IA incomplète (${res.stop_reason})`)
  return res.content.flatMap((b) => (b.type === 'text' ? [b.text] : [])).join('')
}

async function openai(schema: Record<string, unknown>, system: string, user: string): Promise<string> {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${env('OPENAI_API_KEY')}` },
    signal: AbortSignal.timeout(120_000),
    body: JSON.stringify({
      model: env('OPENAI_MODEL'),
      response_format: { type: 'json_schema', json_schema: { name: 'recettes', schema } },
      messages: [{ role: 'system', content: system }, { role: 'user', content: user }],
    }),
  })
  if (!res.ok) throw new Error(`OpenAI a répondu ${res.status}`)
  const body = (await res.json()) as { choices: { message: { content: string } }[] }
  return body.choices[0]?.message.content ?? ''
}
