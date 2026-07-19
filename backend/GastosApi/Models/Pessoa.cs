using System.ComponentModel.DataAnnotations;

namespace GastosApi.Models;

/// <summary>
/// Representa uma pessoa cadastrada no sistema de controle de gastos.
/// Cada pessoa pode ter várias transações associadas a ela.
/// </summary>
public class Pessoa
{
    /// <summary>
    /// Identificador único, gerado automaticamente pelo banco de dados.
    /// </summary>
    [Key]
    public int Id { get; set; }

    [Required]
    [MaxLength(150)]
    public string Nome { get; set; } = string.Empty;

    [Range(0, 150, ErrorMessage = "Idade deve ser um valor válido.")]
    public int Idade { get; set; }

    /// <summary>
    /// Transações associadas a essa pessoa. Configurado no AppDbContext para que,
    /// ao excluir a pessoa, todas as suas transações sejam excluídas em cascata.
    /// </summary>
    public List<Transacao> Transacoes { get; set; } = new();
}
