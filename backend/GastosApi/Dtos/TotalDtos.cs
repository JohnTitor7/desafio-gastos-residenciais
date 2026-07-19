namespace GastosApi.Dtos;

/// <summary>
/// Resumo financeiro de uma única pessoa: soma de receitas, soma de despesas
/// e o saldo resultante (receitas - despesas).
/// </summary>
public class TotalPessoaDto
{
    public int PessoaId { get; set; }
    public string Nome { get; set; } = string.Empty;
    public decimal TotalReceitas { get; set; }
    public decimal TotalDespesas { get; set; }
    public decimal Saldo { get; set; }
}

/// <summary>
/// Resposta completa da consulta de totais: o resumo de cada pessoa cadastrada
/// mais os totais gerais somando todas elas.
/// </summary>
public class TotalGeralDto
{
    public List<TotalPessoaDto> Pessoas { get; set; } = new();
    public decimal TotalReceitasGeral { get; set; }
    public decimal TotalDespesasGeral { get; set; }
    public decimal SaldoGeral { get; set; }
}
