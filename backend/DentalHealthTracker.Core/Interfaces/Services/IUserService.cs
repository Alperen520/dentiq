using DentalHealthTracker.Core.DTOs.Common;
using DentalHealthTracker.Core.DTOs.User;

namespace DentalHealthTracker.Core.Interfaces.Services;

public interface IUserService
{
    Task<ApiResponse<UserDto>> GetProfileAsync(Guid userId);
    Task<ApiResponse<UserDto>> UpdateProfileAsync(Guid userId, UpdateProfileDto dto);
}
