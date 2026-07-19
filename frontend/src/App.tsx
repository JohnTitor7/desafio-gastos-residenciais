import { useCallback, useEffect, useState } from 'react'
import { api, ApiError } from './api'
import type { Pessoa } from './types'
import PessoasSection from './components/PessoasSection'
import TransacoesSection from './components/TransacoesSection'
import TotaisSection from './components/TotaisSection'
import './App.css'

type Aba = 'pessoas' | 'transacoes' | 'totais'

function App() {
  const [aba, setAba] = useState<Aba>('pessoas')

  // Lista de pessoas é mantida aqui (no componente pai) porque tanto o
  // cadastro de pessoas quanto o formulário de transações precisam dela.
  const [pessoas, setPessoas] = useState<Pessoa[]>([])
  const [erroPessoas, setErroPessoas] = useState<string | null>(null)

  const recarregarPessoas = useCallback(async () => {
    try {
      const lista = await api.pessoas.listar()
      setPessoas(lista)
      setErroPessoas(null)
    } catch (err) {
      setErroPessoas(
        err instanceof ApiError ? err.message : 'Não foi possível carregar as pessoas.'
      )
    }
  }, [])

  useEffect(() => {
    recarregarPessoas()
  }, [recarregarPessoas])

  return (
    <div className="app">
      <header className="app-header">
        <h1>Controle de Gastos Residenciais</h1>
        <p>Cadastre pessoas, registre receitas e despesas e acompanhe o saldo de cada uma.</p>
      </header>

      <nav className="tabs" role="tablist" aria-label="Seções">
        <button
          role="tab"
          aria-selected={aba === 'pessoas'}
          className={aba === 'pessoas' ? 'tab tab-ativa' : 'tab'}
          onClick={() => setAba('pessoas')}
        >
          Pessoas
        </button>
        <button
          role="tab"
          aria-selected={aba === 'transacoes'}
          className={aba === 'transacoes' ? 'tab tab-ativa' : 'tab'}
          onClick={() => setAba('transacoes')}
        >
          Transações
        </button>
        <button
          role="tab"
          aria-selected={aba === 'totais'}
          className={aba === 'totais' ? 'tab tab-ativa' : 'tab'}
          onClick={() => setAba('totais')}
        >
          Totais
        </button>
      </nav>

      <main className="app-main">
        {erroPessoas && <p className="mensagem-erro">{erroPessoas}</p>}

        {aba === 'pessoas' && (
          <PessoasSection pessoas={pessoas} onPessoasAlteradas={recarregarPessoas} />
        )}
        {aba === 'transacoes' && <TransacoesSection pessoas={pessoas} />}
        {aba === 'totais' && <TotaisSection />}
      </main>
    </div>
  )
}

export default App
