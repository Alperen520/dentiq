using DentalHealthTracker.Core.DTOs.Common;
using DentalHealthTracker.Core.DTOs.User;
using DentalHealthTracker.Core.Helpers;
using DentalHealthTracker.Core.Interfaces.Repositories;
using DentalHealthTracker.Core.Interfaces.Services;
using Microsoft.Extensions.Configuration;

namespace DentalHealthTracker.Business.Services;

public class UserService : IUserService
{
    private readonly IUserRepository _userRepository;
    private readonly IConfiguration _configuration;

    public UserService(IUserRepository userRepository, IConfiguration configuration)
    {
        _userRepository = userRepository;
        _configuration = configuration;
    }

    public async Task<ApiResponse<UserDto>> GetProfileAsync(Guid userId)
    {
        var user = await _userRepository.GetByIdAsync(userId);
        if (user is null)
            return ApiResponse<UserDto>.Fail("Kullanıcı bulunamadı.");

        return ApiResponse<UserDto>.Ok(new UserDto
        {
            Id = user.Id,
            Email = user.Email,
            FirstName = user.FirstName,
            LastName = user.LastName,
            BirthDate = user.BirthDate,
            CreatedAt = user.CreatedAt
        });
    }

    public async Task<ApiResponse<UserDto>> UpdateProfileAsync(Guid userId, UpdateProfileDto dto)
    {
        var user = await _userRepository.GetByIdAsync(userId);
        if (user is null)
            return ApiResponse<UserDto>.Fail("Kullanıcı bulunamadı.");

        if (user.Email != dto.Email)
        {
            if (await _userRepository.EmailExistsAsync(dto.Email, userId))
                return ApiResponse<UserDto>.Fail("Bu email adresi başka bir kullanıcıya kayıtlıdır.");
        }

        var encryptionKey = _configuration["Encryption:Key"]!;

        user.Email = dto.Email;
        user.PasswordHash = EncryptionHelper.Encrypt(dto.Password, encryptionKey);
        user.FirstName = dto.FirstName;
        user.LastName = dto.LastName;
        user.BirthDate = dto.BirthDate;

        await _userRepository.UpdateAsync(user);

        return ApiResponse<UserDto>.Ok(new UserDto
        {
            Id = user.Id,
            Email = user.Email,
            FirstName = user.FirstName,
            LastName = user.LastName,
            BirthDate = user.BirthDate,
            CreatedAt = user.CreatedAt
        }, "Profil başarıyla güncellendi.");
    }
}
