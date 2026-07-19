import type { Pessoa, Transacao, TotalGeral, TipoTransacao } from './types'

// Endereço base da API .NET. Ajuste aqui caso o backend rode em outra porta/URL.
const API_BASE_URL = 'http://localhost:5000/api'

/**
 * Erro lançado quando a API responde com um status de erro.
 * Guarda a mensagem enviada pelo backend para ser exibida ao usuário.
 */
export class ApiError extends Error {}

async function tratarResposta<T>(resposta: Response): Promise<T> {
  if (!resposta.ok) {
    let mensagem = `Erro ${resposta.status} ao comunicar com o servidor.`
    try {
      const corpo = await resposta.json()
      mensagem = corpo?.mensagem ?? corpo?.title ?? mensagem
    } catch {
      // resposta sem corpo JSON; mantém a mensagem padrão
    }
    throw new ApiError(mensagem)
  }

  if (resposta.status === 204) {
    return undefined as T
  }

  return resposta.json() as Promise<T>
}

export const api = {
  pessoas: {
    listar: (): Promise<Pessoa[]> =>
      fetch(`${API_BASE_URL}/pessoas`).then((r) => tratarResposta<Pessoa[]>(r)),

    criar: (nome: string, idade: number): Promise<Pessoa> =>
      fetch(`${API_BASE_URL}/pessoas`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, idade }),
      }).then((r) => tratarResposta<Pessoa>(r)),

    excluir: (id: number): Promise<void> =>
      fetch(`${API_BASE_URL}/pessoas/${id}`, { method: 'DELETE' }).then((r) =>
        tratarResposta<void>(r)
      ),
  },

  transacoes: {
    listar: (): Promise<Transacao[]> =>
      fetch(`${API_BASE_URL}/transacoes`).then((r) => tratarResposta<Transacao[]>(r)),

    criar: (
      descricao: string,
      valor: number,
      tipo: TipoTransacao,
      pessoaId: number
    ): Promise<Transacao> =>
      fetch(`${API_BASE_URL}/transacoes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ descricao, valor, tipo, pessoaId }),
      }).then((r) => tratarResposta<Transacao>(r)),
  },

  totais: {
    consultar: (): Promise<TotalGeral> =>
      fetch(`${API_BASE_URL}/totais`).then((r) => tratarResposta<TotalGeral>(r)),
  },
}
