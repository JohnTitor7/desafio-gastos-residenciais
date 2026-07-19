using GastosApi.Data;
using GastosApi.Dtos;
using GastosApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace GastosApi.Controllers;

[ApiController]
[Route("api/transacoes")]
public class TransacoesController : ControllerBase
{
    private readonly AppDbContext _context;

    public TransacoesController(AppDbContext context)
    {
        _context = context;
    }

    /// <summary>
    /// Lista todas as transações cadastradas, já com o nome da pessoa
    /// correspondente para facilitar a exibição no front-end.
    /// </summary>
    [HttpGet]
    public async Task<ActionResult<IEnumerable<TransacaoResponseDto>>> GetAll()
    {
        var transacoes = await _context.Transacoes
            .Include(t => t.Pessoa)
            .OrderByDescending(t => t.Id)
            .Select(t => new TransacaoResponseDto
            {
                Id = t.Id,
                Descricao = t.Descricao,
                Valor = t.Valor,
                Tipo = t.Tipo,
                PessoaId = t.PessoaId,
                PessoaNome = t.Pessoa!.Nome
            })
            .ToListAsync();

        return Ok(transacoes);
    }

    /// <summary>
    /// Cadastra uma nova transação.
    /// Regra de negócio: se a pessoa informada for menor de idade (menor de 18 anos),
    /// apenas transações do tipo Despesa podem ser cadastradas para ela.
    /// </summary>
    [HttpPost]
    public async Task<ActionResult<TransacaoResponseDto>> Create([FromBody] TransacaoCreateDto dto)
    {
        if (!ModelState.IsValid)
        {
            return ValidationProblem(ModelState);
        }

        var pessoa = await _context.Pessoas.FindAsync(dto.PessoaId);
        if (pessoa is null)
        {
            return NotFound(new { mensagem = $"Pessoa com id {dto.PessoaId} não encontrada." });
        }

        // Regra de negócio central do desafio: menores de 18 anos só podem ter despesas.
        const int idadeMinimaParaReceita = 18;
        if (pessoa.Idade < idadeMinimaParaReceita && dto.Tipo == TipoTransacao.Receita)
        {
            return BadRequest(new
            {
                mensagem = $"{pessoa.Nome} é menor de idade ({pessoa.Idade} anos) e por isso só pode ter transações do tipo despesa."
            });
        }

        var transacao = new Transacao
        {
            Descricao = dto.Descricao.Trim(),
            Valor = dto.Valor,
            Tipo = dto.Tipo,
            PessoaId = dto.PessoaId
        };

        _context.Transacoes.Add(transacao);
        await _context.SaveChangesAsync();

        var response = new TransacaoResponseDto
        {
            Id = transacao.Id,
            Descricao = transacao.Descricao,
            Valor = transacao.Valor,
            Tipo = transacao.Tipo,
            PessoaId = transacao.PessoaId,
            PessoaNome = pessoa.Nome
        };

        return CreatedAtAction(nameof(GetAll), new { id = transacao.Id }, response);
    }
}
