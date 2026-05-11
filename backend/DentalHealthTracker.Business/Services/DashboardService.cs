using DentalHealthTracker.Core.DTOs.Common;
using DentalHealthTracker.Core.DTOs.Dashboard;
using DentalHealthTracker.Core.DTOs.GoalEntry;
using DentalHealthTracker.Core.Interfaces.Repositories;
using DentalHealthTracker.Core.Interfaces.Services;

namespace DentalHealthTracker.Business.Services;

public class DashboardService : IDashboardService
{
    private readonly IUserRepository _userRepository;
    private readonly IGoalEntryRepository _goalEntryRepository;
    private readonly IGoalRepository _goalRepository;
    private readonly IRecommendationRepository _recommendationRepository;

    public DashboardService(
        IUserRepository userRepository,
        IGoalEntryRepository goalEntryRepository,
        IGoalRepository goalRepository,
        IRecommendationRepository recommendationRepository)
    {
        _userRepository = userRepository;
        _goalEntryRepository = goalEntryRepository;
        _goalRepository = goalRepository;
        _recommendationRepository = recommendationRepository;
    }

    public async Task<ApiResponse<DashboardDto>> GetDashboardAsync(Guid userId)
    {
        var user = await _userRepository.GetByIdAsync(userId);
        if (user is null)
            return ApiResponse<DashboardDto>.Fail("Kullanıcı bulunamadı.");

        var entries = await _goalEntryRepository.GetByUserIdAsync(userId, 7);
        var recommendation = await _recommendationRepository.GetRandomActiveAsync();

        return ApiResponse<DashboardDto>.Ok(new DashboardDto
        {
            UserFullName = $"{user.FirstName} {user.LastName}",
            RecentEntries = entries.Select(e => new GoalEntryDto
            {
                Id = e.Id,
                GoalId = e.GoalId,
                GoalTitle = e.Goal.Title,
                EntryDate = e.EntryDate,
                EntryTime = e.EntryTime,
                DurationMinutes = e.DurationMinutes,
                IsApplied = e.IsApplied,
                CreatedAt = e.CreatedAt
            }).ToList(),
            Recommendation = recommendation?.Content
        });
    }

    public async Task<ApiResponse<HealthSummaryDto>> GetHealthSummaryAsync(Guid userId)
    {
        var entries = await _goalEntryRepository.GetByUserIdAsync(userId, 7);
        var goals = await _goalRepository.GetByUserIdAsync(userId);
        var recommendation = await _recommendationRepository.GetRandomActiveAsync();
        var today = DateOnly.FromDateTime(DateTime.UtcNow);

        return ApiResponse<HealthSummaryDto>.Ok(new HealthSummaryDto
        {
            Last7DaysEntries = entries.Select(e => new GoalEntryDto
            {
                Id = e.Id,
                GoalId = e.GoalId,
                GoalTitle = e.Goal.Title,
                EntryDate = e.EntryDate,
                EntryTime = e.EntryTime,
                DurationMinutes = e.DurationMinutes,
                IsApplied = e.IsApplied,
                CreatedAt = e.CreatedAt
            }).ToList(),
            Recommendation = recommendation?.Content,
            TotalGoals = goals.Count(),
            CompletedToday = entries.Count(e => e.EntryDate == today && e.IsApplied)
        });
    }
}
