// O catálogo é fixo nesta demonstração e mantém o resumo consistente durante a jornada.
export const product = {
  name: 'Interface Lab',
  subtitle: 'Formação Front-end',
  description: 'Curso prático de interfaces responsivas com React e TypeScript.',
  price: 149.9,
} as const

export type Method = 'pix' | 'boleto'
export type Outcome = 'approved' | 'pending' | 'declined' | 'failed' | 'canceled'
export type Details = { name: string; email: string }
export type Errors = Partial<Record<keyof Details, string>>

export const formatPrice = (value: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)

// As mensagens indicam o campo que precisa de correção sem apagar os demais dados.
export function validateDetails(details: Details): Errors {
  const errors: Errors = {}
  if (details.name.trim().length < 3) errors.name = 'Informe seu nome com pelo menos 3 caracteres.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim())) {
    errors.email = 'Informe um e-mail válido, como nome@exemplo.com.'
  }
  return errors
}

// Este adaptador é uma simulação local. Nenhuma transação financeira é realizada.
export async function simulatePayment(method: Method, outcome: Outcome): Promise<{ method: Method; outcome: Outcome }> {
  await new Promise(resolve => setTimeout(resolve, 650))
  return { method, outcome }
}
