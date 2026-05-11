using DentalHealthTracker.Core.DTOs.Common;
using DentalHealthTracker.Core.DTOs.Goal;
using DentalHealthTracker.Core.Entities;
using DentalHealthTracker.Core.Interfaces.Repositories;
using DentalHealthTracker.Core.Interfaces.Services;

namespace DentalHealthTracker.Business.Services;

public class GoalService : IGoalService
{
    private readonly IGoalRepository _goalRepository;
    private readonly IGoalEntryRepository _goalEntryRepository;

    public GoalService(IGoalRepository goalRepository, IGoalEntryRepository goalEntryRepository)
    {
        _goalRepository = goalRepository;
        _goalEntryRepository = goalEntryRepository;
    }

    public async Task<ApiResponse<List<GoalDto>>> GetUserGoalsAsync(Guid userId)
    {
        var goals = await _goalRepository.GetByUserIdAsync(userId);
        var dtos = goals.Select(g => new GoalDto
        {
            Id = g.Id,
            Title = g.Title,
            Description = g.Description,
            PeriodType = g.PeriodType,
            PeriodValue = g.PeriodValue,
            Importance = g.Importance,
            CreatedAt = g.CreatedAt,
            HasEntries = g.GoalEntries.Any()
        }).ToList();

        return ApiResponse<List<GoalDto>>.Ok(dtos);
    }

    public async Task<ApiResponse<GoalDto>> CreateGoalAsync(Guid userId, CreateGoalDto dto)
    {
        var goal = new Goal
        {
            UserId = userId,
            Title = dto.Title,
            Description = dto.Description,
            PeriodType = dto.PeriodType,
            PeriodValue = dto.PeriodValue,
            Importance = dto.Importance
        };

        await _goalRepository.AddAsync(goal);

        return ApiResponse<GoalDto>.Ok(new GoalDto
        {
            Id = goal.Id,
            Title = goal.Title,
            Description = goal.Description,
            PeriodType = goal.PeriodType,
            PeriodValue = goal.PeriodValue,
            Importance = goal.Importance,
            CreatedAt = goal.CreatedAt,
            HasEntries = false
        }, "Hedef başarıyla oluşturuldu.");
    }

    public async Task<ApiResponse> DeleteGoalAsync(Guid userId, Guid goalId, bool confirmed)
    {
        var goal = await _goalRepository.GetByIdWithEntriesAsync(goalId);
        if (goal is null || goal.UserId != userId)
            return ApiResponse.Fail("Hedef bulunamadı.");

        var hasEntries = await _goalEntryRepository.GoalHasEntriesAsync(goalId);
        if (hasEntries && !confirmed)
            return ApiResponse.Fail("CONFIRMATION_REQUIRED");

        await _goalRepository.DeleteAsync(goal);
        return ApiResponse.Ok("Hedef başarıyla silindi.");
    }
}
