using DentalHealthTracker.Core.DTOs.Auth;
using DentalHealthTracker.Core.DTOs.Common;

namespace DentalHealthTracker.Core.Interfaces.Services;

public interface IAuthService
{
    Task<ApiResponse<AuthResponseDto>> RegisterAsync(RegisterDto dto);
    Task<ApiResponse<AuthResponseDto>> LoginAsync(LoginDto dto);
    Task<ApiResponse> VerifyEmailAsync(string email);
    Task<ApiResponse> ResetPasswordAsync(ResetPasswordDto dto);
}
