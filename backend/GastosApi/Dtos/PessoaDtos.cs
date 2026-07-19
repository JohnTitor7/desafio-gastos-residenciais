using System.ComponentModel.DataAnnotations;

namespace GastosApi.Dtos;

/// <summary>
/// Dados recebidos para cadastrar uma nova pessoa.
/// </summary>
public class PessoaCreateDto
{
    [Required(ErrorMessage = "O nome é obrigatório.")]
    [MaxLength(150)]
    public string Nome { get; set; } = string.Empty;

    [Range(0, 150, ErrorMessage = "A idade deve ser um valor válido.")]
    public int Idade { get; set; }
}

/// <summary>
/// Dados devolvidos pela API ao consultar uma pessoa.
/// </summary>
public class PessoaResponseDto
{
    public int Id { get; set; }
    public string Nome { get; set; } = string.Empty;
    public int Idade { get; set; }
}
