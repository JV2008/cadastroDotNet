using Microsoft.AspNetCore.Mvc;
using exemploNet.Services;
using exemploNet.DTOs;
using exemploNet.Models;

namespace exemploNet.controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly UsuarioService _usuarioService;
    private readonly TokenService _tokenService;

    public AuthController(UsuarioService usuarioService, TokenService tokenService)
    {
        _usuarioService = usuarioService;
        _tokenService = tokenService;
    }

    [HttpPost("login")]
    public IActionResult Login([FromBody] LoginDTO dto)
    {
        var usuario = _usuarioService.GetAll()
            .FirstOrDefault(u => u.Email == dto.Email);

        if (usuario == null)
            return Unauthorized("Usuário inválido");

        // 🔐 depois vamos validar senha

        var token = _tokenService.GerarToken(usuario.Email);

        return Ok(new { token });
    }

    [HttpPost("register")]
    public IActionResult Register([FromBody] UsuarioCreateDTO dto)
    {
        var usuario = new Usuario
        {
            Nome = dto.Nome,
            Email = dto.Email,
            SenhaHash = dto.Senha
        };

        _usuarioService.Create(usuario); // ✅ CORRETO

        return Ok(new
        {
            message = "Usuário criado com sucesso"
        });
    }
}