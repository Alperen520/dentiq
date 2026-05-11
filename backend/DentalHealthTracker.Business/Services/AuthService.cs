using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using DentalHealthTracker.Core.DTOs.Auth;
using DentalHealthTracker.Core.DTOs.Common;
using DentalHealthTracker.Core.Entities;
using DentalHealthTracker.Core.Helpers;
using DentalHealthTracker.Core.Interfaces.Repositories;
using DentalHealthTracker.Core.Interfaces.Services;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;

namespace DentalHealthTracker.Business.Services;

public class AuthService : IAuthService
{
    private readonly IUserRepository _userRepository;
    private readonly IEmailService _emailService;
    private readonly IConfiguration _configuration;

    public AuthService(
        IUserRepository userRepository,
        IEmailService emailService,
        IConfiguration configuration)
    {
        _userRepository = userRepository;
        _emailService = emailService;
        _configuration = configuration;
    }

    public async Task<ApiResponse<AuthResponseDto>> RegisterAsync(RegisterDto dto)
    {
        if (await _userRepository.EmailExistsAsync(dto.Email))
            return ApiResponse<AuthResponseDto>.Fail("Bu email adresi zaten kayıtlı.");

        var encryptionKey = _configuration["Encryption:Key"]!;
        var user = new User
        {
            Email = dto.Email,
            PasswordHash = EncryptionHelper.Encrypt(dto.Password, encryptionKey),
            FirstName = dto.FirstName,
            LastName = dto.LastName,
            BirthDate = dto.BirthDate
        };

        await _userRepository.AddAsync(user);

        try
        {
            await _emailService.SendWelcomeEmailAsync(user.Email, $"{user.FirstName} {user.LastName}");
        }
        catch
        {
            // Email gonderilemese bile kayit basarili sayilir
        }

        var token = GenerateJwtToken(user);
        return ApiResponse<AuthResponseDto>.Ok(new AuthResponseDto
        {
            Token = token,
            Email = user.Email,
            FullName = $"{user.FirstName} {user.LastName}",
            ExpiresAt = DateTime.UtcNow.AddHours(24)
        }, "Kayıt başarılı.");
    }

    public async Task<ApiResponse<AuthResponseDto>> LoginAsync(LoginDto dto)
    {
        var user = await _userRepository.GetByEmailAsync(dto.Email);
        if (user is null)
            return ApiResponse<AuthResponseDto>.Fail("Bu email adresi ile kayıtlı kullanıcı bulunamadı.");

        var encryptionKey = _configuration["Encryption:Key"]!;
        var decryptedPassword = EncryptionHelper.Decrypt(user.PasswordHash, encryptionKey);

        if (decryptedPassword != dto.Password)
            return ApiResponse<AuthResponseDto>.Fail("Girdiğiniz parola hatalıdır.");

        var token = GenerateJwtToken(user);
        return ApiResponse<AuthResponseDto>.Ok(new AuthResponseDto
        {
            Token = token,
            Email = user.Email,
            FullName = $"{user.FirstName} {user.LastName}",
            ExpiresAt = DateTime.UtcNow.AddHours(24)
        });
    }

    public async Task<ApiResponse> VerifyEmailAsync(string email)
    {
        var exists = await _userRepository.EmailExistsAsync(email);
        if (!exists)
            return ApiResponse.Fail("Bu email adresi ile kayıtlı kullanıcı bulunamadı.");

        return ApiResponse.Ok();
    }

    public async Task<ApiResponse> ResetPasswordAsync(ResetPasswordDto dto)
    {
        var user = await _userRepository.GetByEmailAsync(dto.Email);
        if (user is null)
            return ApiResponse.Fail("Kullanıcı bulunamadı.");

        var encryptionKey = _configuration["Encryption:Key"]!;
        user.PasswordHash = EncryptionHelper.Encrypt(dto.NewPassword, encryptionKey);
        user.UpdatedAt = DateTime.UtcNow;

        await _userRepository.UpdateAsync(user);
        return ApiResponse.Ok("Parola başarıyla güncellendi.");
    }

    private string GenerateJwtToken(User user)
    {
        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_configuration["Jwt:Key"]!));
        var credentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

        var claims = new[]
        {
            new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new Claim(ClaimTypes.Email, user.Email),
            new Claim(ClaimTypes.Name, $"{user.FirstName} {user.LastName}")
        };

        var token = new JwtSecurityToken(
            issuer: _configuration["Jwt:Issuer"],
            audience: _configuration["Jwt:Audience"],
            claims: claims,
            expires: DateTime.UtcNow.AddHours(24),
            signingCredentials: credentials);

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}
