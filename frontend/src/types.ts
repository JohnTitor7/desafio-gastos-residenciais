export type TipoTransacao = 'Despesa' | 'Receita'

export interface Pessoa {
  id: number
  nome: string
  idade: number
}

export interface Transacao {
  id: number
  descricao: string
  valor: number
  tipo: TipoTransacao
  pessoaId: number
  pessoaNome: string
}

export interface TotalPessoa {
  pessoaId: number
  nome: string
  totalReceitas: number
  totalDespesas: number
  saldo: number
}

export interface TotalGeral {
  pessoas: TotalPessoa[]
  totalReceitasGeral: number
  totalDespesasGeral: number
  saldoGeral: number
}
