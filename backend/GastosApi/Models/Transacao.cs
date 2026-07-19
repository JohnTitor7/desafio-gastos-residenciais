using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GastosApi.Models;

/// <summary>
/// Representa uma transação financeira (receita ou despesa) vinculada a uma pessoa.
/// Não possui edição/exclusão por regra do desafio: apenas criação e listagem.
/// </summary>
public class Transacao
{
    /// <summary>
    /// Identificador único, gerado automaticamente pelo banco de dados.
    /// </summary>
    [Key]
    public int Id { get; set; }

    [Required]
    [MaxLength(200)]
    public string Descricao { get; set; } = string.Empty;

    /// <summary>
    /// Valor monetário da transação. Sempre armazenado como um número positivo;
    /// o sinal (entrada/saída) é determinado pelo campo Tipo.
    /// </summary>
    [Column(TypeName = "decimal(18,2)")]
    [Range(0.01, double.MaxValue, ErrorMessage = "Valor deve ser maior que zero.")]
    public decimal Valor { get; set; }

    public TipoTransacao Tipo { get; set; }

    /// <summary>
    /// Chave estrangeira para a pessoa dona da transação. Deve corresponder
    /// a um identificador de pessoa já cadastrado.
    /// </summary>
    public int PessoaId { get; set; }

    public Pessoa? Pessoa { get; set; }
}
