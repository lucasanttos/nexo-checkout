import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { App } from './App'
import { validateDetails } from './checkout'

// Os testes percorrem a interface como uma pessoa usando o checkout.
describe('Checkout', () => {
  it('orienta a correção dos campos antes de iniciar', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Iniciar pagamento' }))
    expect(screen.getByText('Informe seu nome com pelo menos 3 caracteres.')).toBeInTheDocument()
    expect(screen.getByText('Informe um e-mail válido, como nome@exemplo.com.')).toBeInTheDocument()
    expect(screen.getByLabelText('Nome completo')).toHaveFocus()
  })

  it('conclui a demonstração e permite voltar com os dados preservados', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.type(screen.getByLabelText('Nome completo'), 'Pessoa de Teste')
    await user.type(screen.getByLabelText('E-mail'), 'teste@exemplo.com')
    await user.click(screen.getByRole('radio', { name: /Boleto/ }))
    await user.click(screen.getByRole('button', { name: 'Iniciar pagamento' }))
    expect(screen.getByRole('button', { name: /Iniciando pagamento/ })).toBeDisabled()
    expect(await screen.findByRole('heading', { name: 'Simulação aprovada' })).toBeInTheDocument()
    expect(screen.getByText('Forma selecionada · Boleto')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Voltar ao checkout' }))
    expect(screen.getByLabelText('E-mail')).toHaveValue('teste@exemplo.com')
    expect(screen.getByRole('radio', { name: /Boleto/ })).toBeChecked()
  })

  it.each([
    ['pending', 'Pagamento pendente'],
    ['declined', 'Pagamento recusado'],
    ['failed', 'Falha no pagamento'],
    ['canceled', 'Pagamento cancelado'],
  ])('apresenta o cenário %s', async (scenario, title) => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByText('Recursos de demonstração'))
    await user.selectOptions(screen.getByLabelText('Resultado da próxima simulação'), scenario)
    await user.type(screen.getByLabelText('Nome completo'), 'Pessoa de Teste')
    await user.type(screen.getByLabelText('E-mail'), 'teste@exemplo.com')
    await user.click(screen.getByRole('button', { name: 'Iniciar pagamento' }))
    expect(await screen.findByRole('heading', { name: title })).toBeInTheDocument()
    if (scenario === 'failed') {
      await user.click(screen.getByRole('button', { name: 'Voltar ao checkout' }))
      expect(screen.getByLabelText('Resultado da próxima simulação')).toHaveValue('approved')
      expect(screen.getByLabelText('E-mail')).toHaveValue('teste@exemplo.com')
    }
  })

  it('aceita espaços externos em dados válidos', () => {
    expect(validateDetails({ name: '  Pessoa  ', email: '  teste@exemplo.com  ' })).toEqual({})
  })
})
