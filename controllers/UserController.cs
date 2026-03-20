using Microsoft.AspNetCore.Mvc;
using exemploNet.Models;
using exemploNet.Services;
using exemploNet.DTOs;

namespace exemploNet.controllers;

[ApiController]
[Route("api/[controller]")]
public class UserController : ControllerBase
{
    private readonly UsuarioService _service;
    private readonly AuthService _authService;

    public UserController(UsuarioService service, AuthService authService)
    {
        _service = service;
        _authService = authService;
    }

    [HttpGet]
    public IActionResult Get()
    {
        return Ok(_service.GetAll());
    }

    [HttpGet("{id}")]
    public IActionResult GetById(int id)
    {
        var usuario = _service.GetById(id);

        if (usuario == null)
            return NotFound("Usuário não encontrado");

        return Ok(usuario);
    }

    [HttpPost]
    public IActionResult Create(UsuarioCreateDTO dto)
    {
        var usuario = new Usuario
        {
            Nome = dto.Nome,
            Email = dto.Email,
            SenhaHash = _authService.GerarHash(dto.Senha)
        };

        var criado = _service.Create(usuario);

        return Ok(criado);
    }

    [HttpPut("{id}")]
    public IActionResult Update(int id, Usuario usuario)
    {
        var atualizado = _service.Update(id, usuario);

        if (!atualizado)
            return NotFound("Usuário não encontrado");

        return Ok("Atualizado com sucesso");
    }

    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        var deletado = _service.Delete(id);

        if (!deletado)
            return NotFound("Usuário não encontrado");

        return Ok("Deletado com sucesso");
    }

}