using DentalHealthTracker.Core.DTOs.Common;
using DentalHealthTracker.Core.DTOs.GoalEntry;

namespace DentalHealthTracker.Core.Interfaces.Services;

public interface IGoalEntryService
{
    Task<ApiResponse<List<GoalEntryDto>>> GetUserEntriesAsync(Guid userId, int days = 7);
    Task<ApiResponse<GoalEntryDto>> CreateEntryAsync(Guid userId, CreateGoalEntryDto dto);
}
