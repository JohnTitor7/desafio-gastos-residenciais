import { useEffect, useState, type FormEvent } from 'react'
import { api, ApiError } from '../api'
import type { Pessoa, Transacao, TipoTransacao } from '../types'

interface Props {
  pessoas: Pessoa[]
}

function formatarMoeda(valor: number): string {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

/**
 * Seção responsável pelo registro e listagem de transações (receitas e despesas).
 * Não permite edição/exclusão, conforme a regra do desafio.
 * Bloqueia o tipo "Receita" no formulário quando a pessoa selecionada é menor de idade,
 * como reforço em tela da regra que também é validada no back-end.
 */
export default function TransacoesSection({ pessoas }: Props) {
  const [transacoes, setTransacoes] = useState<Transacao[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erroLista, setErroLista] = useState<string | null>(null)

  const [descricao, setDescricao] = useState('')
  const [valor, setValor] = useState('')
  const [tipo, setTipo] = useState<TipoTransacao>('Despesa')
  const [pessoaId, setPessoaId] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [erroForm, setErroForm] = useState<string | null>(null)

  async function carregarTransacoes() {
    setCarregando(true)
    try {
      const lista = await api.transacoes.listar()
      setTransacoes(lista)
      setErroLista(null)
    } catch (err) {
      setErroLista(
        err instanceof ApiError ? err.message : 'Não foi possível carregar as transações.'
      )
    } finally {
      setCarregando(false)
    }
  }

  useEffect(() => {
    carregarTransacoes()
  }, [])

  const pessoaSelecionada = pessoas.find((p) => p.id === Number(pessoaId))
  const pessoaEhMenorDeIdade = pessoaSelecionada !== undefined && pessoaSelecionada.idade < 18

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setErroForm(null)

    if (!descricao.trim() || valor === '' || pessoaId === '') {
      setErroForm('Preencha descrição, valor e pessoa.')
      return
    }

    setEnviando(true)
    try {
      await api.transacoes.criar(descricao.trim(), Number(valor), tipo, Number(pessoaId))
      setDescricao('')
      setValor('')
      setTipo('Despesa')
      await carregarTransacoes()
    } catch (err) {
      setErroForm(
        err instanceof ApiError ? err.message : 'Não foi possível cadastrar a transação.'
      )
    } finally {
      setEnviando(false)
    }
  }

  return (
    <section className="card">
      <h2>Registrar transação</h2>
      {pessoas.length === 0 ? (
        <p className="mensagem-vazia">Cadastre uma pessoa antes de registrar transações.</p>
      ) : (
        <form onSubmit={handleSubmit} className="formulario">
          <div className="campo">
            <label htmlFor="descricao">Descrição</label>
            <input
              id="descricao"
              type="text"
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              placeholder="Ex: Supermercado, Salário..."
            />
          </div>
          <div className="campo campo-curto">
            <label htmlFor="valor">Valor</label>
            <input
              id="valor"
              type="number"
              min={0.01}
              step="0.01"
              value={valor}
              onChange={(e) => setValor(e.target.value)}
              placeholder="0,00"
            />
          </div>
          <div className="campo campo-curto">
            <label htmlFor="tipo">Tipo</label>
            <select
              id="tipo"
              value={tipo}
              onChange={(e) => setTipo(e.target.value as TipoTransacao)}
              disabled={pessoaEhMenorDeIdade}
            >
              <option value="Despesa">Despesa</option>
              <option value="Receita">Receita</option>
            </select>
          </div>
          <div className="campo">
            <label htmlFor="pessoa">Pessoa</label>
            <select
              id="pessoa"
              value={pessoaId}
              onChange={(e) => {
                setPessoaId(e.target.value)
                const p = pessoas.find((x) => x.id === Number(e.target.value))
                if (p && p.idade < 18) setTipo('Despesa')
              }}
            >
              <option value="">Selecione...</option>
              {pessoas.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nome}
                </option>
              ))}
            </select>
          </div>
          <button type="submit" disabled={enviando}>
            {enviando ? 'Registrando...' : 'Registrar'}
          </button>
        </form>
      )}

      {pessoaEhMenorDeIdade && (
        <p className="mensagem-aviso">
          {pessoaSelecionada?.nome} é menor de idade: apenas despesas podem ser registradas.
        </p>
      )}
      {erroForm && <p className="mensagem-erro">{erroForm}</p>}

      <h2>Transações registradas</h2>
      {erroLista && <p className="mensagem-erro">{erroLista}</p>}
      {carregando ? (
        <p className="mensagem-vazia">Carregando...</p>
      ) : transacoes.length === 0 ? (
        <p className="mensagem-vazia">Nenhuma transação registrada ainda.</p>
      ) : (
        <table className="tabela">
          <thead>
            <tr>
              <th>Id</th>
              <th>Descrição</th>
              <th>Pessoa</th>
              <th>Tipo</th>
              <th>Valor</th>
            </tr>
          </thead>
          <tbody>
            {transacoes.map((t) => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.descricao}</td>
                <td>{t.pessoaNome}</td>
                <td>
                  <span
                    className={
                      t.tipo === 'Receita' ? 'etiqueta etiqueta-receita' : 'etiqueta etiqueta-despesa'
                    }
                  >
                    {t.tipo}
                  </span>
                </td>
                <td>{formatarMoeda(t.valor)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}
