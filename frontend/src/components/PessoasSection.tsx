import { useState, type FormEvent } from 'react'
import { api, ApiError } from '../api'
import type { Pessoa } from '../types'

interface Props {
  pessoas: Pessoa[]
  onPessoasAlteradas: () => void
}

/**
 * Seção responsável pelo cadastro, listagem e exclusão de pessoas.
 * A exclusão de uma pessoa também remove suas transações no back-end (cascade),
 * por isso avisamos o usuário disso antes de confirmar.
 */
export default function PessoasSection({ pessoas, onPessoasAlteradas }: Props) {
  const [nome, setNome] = useState('')
  const [idade, setIdade] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState<string | null>(null)
  const [excluindoId, setExcluindoId] = useState<number | null>(null)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setErro(null)

    if (!nome.trim() || idade === '') {
      setErro('Preencha nome e idade.')
      return
    }

    setEnviando(true)
    try {
      await api.pessoas.criar(nome.trim(), Number(idade))
      setNome('')
      setIdade('')
      onPessoasAlteradas()
    } catch (err) {
      setErro(err instanceof ApiError ? err.message : 'Não foi possível cadastrar a pessoa.')
    } finally {
      setEnviando(false)
    }
  }

  async function handleExcluir(pessoa: Pessoa) {
    const confirmar = window.confirm(
      `Excluir ${pessoa.nome}? Todas as transações dessa pessoa também serão excluídas.`
    )
    if (!confirmar) return

    setExcluindoId(pessoa.id)
    setErro(null)
    try {
      await api.pessoas.excluir(pessoa.id)
      onPessoasAlteradas()
    } catch (err) {
      setErro(err instanceof ApiError ? err.message : 'Não foi possível excluir a pessoa.')
    } finally {
      setExcluindoId(null)
    }
  }

  return (
    <section className="card">
      <h2>Cadastrar pessoa</h2>
      <form onSubmit={handleSubmit} className="formulario">
        <div className="campo">
          <label htmlFor="nome">Nome</label>
          <input
            id="nome"
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Nome completo"
          />
        </div>
        <div className="campo campo-curto">
          <label htmlFor="idade">Idade</label>
          <input
            id="idade"
            type="number"
            min={0}
            max={150}
            value={idade}
            onChange={(e) => setIdade(e.target.value)}
            placeholder="Idade"
          />
        </div>
        <button type="submit" disabled={enviando}>
          {enviando ? 'Cadastrando...' : 'Cadastrar'}
        </button>
      </form>

      {erro && <p className="mensagem-erro">{erro}</p>}

      <h2>Pessoas cadastradas</h2>
      {pessoas.length === 0 ? (
        <p className="mensagem-vazia">Nenhuma pessoa cadastrada ainda.</p>
      ) : (
        <table className="tabela">
          <thead>
            <tr>
              <th>Id</th>
              <th>Nome</th>
              <th>Idade</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {pessoas.map((pessoa) => (
              <tr key={pessoa.id}>
                <td>{pessoa.id}</td>
                <td>{pessoa.nome}</td>
                <td>
                  {pessoa.idade}
                  {pessoa.idade < 18 ? ' (menor de idade)' : ''}
                </td>
                <td>
                  <button
                    type="button"
                    className="botao-excluir"
                    onClick={() => handleExcluir(pessoa)}
                    disabled={excluindoId === pessoa.id}
                  >
                    {excluindoId === pessoa.id ? 'Excluindo...' : 'Excluir'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}
