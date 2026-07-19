using System.ComponentModel.DataAnnotations;
using GastosApi.Models;

namespace GastosApi.Dtos;

/// <summary>
/// Dados recebidos para cadastrar uma nova transação.
/// </summary>
public class TransacaoCreateDto
{
    [Required(ErrorMessage = "A descrição é obrigatória.")]
    [MaxLength(200)]
    public string Descricao { get; set; } = string.Empty;

    [Range(0.01, double.MaxValue, ErrorMessage = "O valor deve ser maior que zero.")]
    public decimal Valor { get; set; }

    public TipoTransacao Tipo { get; set; }

    [Required(ErrorMessage = "O identificador da pessoa é obrigatório.")]
    public int PessoaId { get; set; }
}

/// <summary>
/// Dados devolvidos pela API ao consultar uma transação.
/// Inclui o nome da pessoa para facilitar a exibição no front-end,
/// sem que ele precise cruzar os dados manualmente.
/// </summary>
public class TransacaoResponseDto
{
    public int Id { get; set; }
    public string Descricao { get; set; } = string.Empty;
    public decimal Valor { get; set; }
    public TipoTransacao Tipo { get; set; }
    public int PessoaId { get; set; }
    public string PessoaNome { get; set; } = string.Empty;
}
