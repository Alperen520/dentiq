using DentalHealthTracker.Core.DTOs.Common;
using DentalHealthTracker.Core.DTOs.Goal;

namespace DentalHealthTracker.Core.Interfaces.Services;

public interface IGoalService
{
    Task<ApiResponse<List<GoalDto>>> GetUserGoalsAsync(Guid userId);
    Task<ApiResponse<GoalDto>> CreateGoalAsync(Guid userId, CreateGoalDto dto);
    Task<ApiResponse> DeleteGoalAsync(Guid userId, Guid goalId, bool confirmed);
}
