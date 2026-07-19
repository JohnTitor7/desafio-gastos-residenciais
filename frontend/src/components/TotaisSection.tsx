import { useEffect, useState } from 'react'
import { api, ApiError } from '../api'
import type { TotalGeral } from '../types'

function formatarMoeda(valor: number): string {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

/**
 * Seção de consulta: mostra, para cada pessoa cadastrada, o total de receitas,
 * total de despesas e o saldo, além do total geral somando todas as pessoas.
 * Busca os dados novamente toda vez que a aba é aberta, para refletir o estado atual.
 */
export default function TotaisSection() {
  const [totais, setTotais] = useState<TotalGeral | null>(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState<string | null>(null)

  useEffect(() => {
    api.totais
      .consultar()
      .then((dados) => {
        setTotais(dados)
        setErro(null)
      })
      .catch((err) => {
        setErro(err instanceof ApiError ? err.message : 'Não foi possível carregar os totais.')
      })
      .finally(() => setCarregando(false))
  }, [])

  if (carregando) {
    return (
      <section className="card">
        <p className="mensagem-vazia">Carregando...</p>
      </section>
    )
  }

  if (erro) {
    return (
      <section className="card">
        <p className="mensagem-erro">{erro}</p>
      </section>
    )
  }

  if (!totais || totais.pessoas.length === 0) {
    return (
      <section className="card">
        <p className="mensagem-vazia">Nenhuma pessoa cadastrada ainda.</p>
      </section>
    )
  }

  return (
    <section className="card">
      <h2>Totais por pessoa</h2>
      <table className="tabela">
        <thead>
          <tr>
            <th>Pessoa</th>
            <th>Receitas</th>
            <th>Despesas</th>
            <th>Saldo</th>
          </tr>
        </thead>
        <tbody>
          {totais.pessoas.map((p) => (
            <tr key={p.pessoaId}>
              <td>{p.nome}</td>
              <td>{formatarMoeda(p.totalReceitas)}</td>
              <td>{formatarMoeda(p.totalDespesas)}</td>
              <td className={p.saldo >= 0 ? 'saldo-positivo' : 'saldo-negativo'}>
                {formatarMoeda(p.saldo)}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td>Total geral</td>
            <td>{formatarMoeda(totais.totalReceitasGeral)}</td>
            <td>{formatarMoeda(totais.totalDespesasGeral)}</td>
            <td className={totais.saldoGeral >= 0 ? 'saldo-positivo' : 'saldo-negativo'}>
              {formatarMoeda(totais.saldoGeral)}
            </td>
          </tr>
        </tfoot>
      </table>
    </section>
  )
}
