using DentalHealthTracker.Core.DTOs.Common;
using DentalHealthTracker.Core.DTOs.GoalEntry;
using DentalHealthTracker.Core.Entities;
using DentalHealthTracker.Core.Interfaces.Repositories;
using DentalHealthTracker.Core.Interfaces.Services;

namespace DentalHealthTracker.Business.Services;

public class GoalEntryService : IGoalEntryService
{
    private readonly IGoalEntryRepository _goalEntryRepository;
    private readonly IGoalRepository _goalRepository;

    public GoalEntryService(IGoalEntryRepository goalEntryRepository, IGoalRepository goalRepository)
    {
        _goalEntryRepository = goalEntryRepository;
        _goalRepository = goalRepository;
    }

    public async Task<ApiResponse<List<GoalEntryDto>>> GetUserEntriesAsync(Guid userId, int days = 7)
    {
        var entries = await _goalEntryRepository.GetByUserIdAsync(userId, days);
        var dtos = entries.Select(e => new GoalEntryDto
        {
            Id = e.Id,
            GoalId = e.GoalId,
            GoalTitle = e.Goal.Title,
            EntryDate = e.EntryDate,
            EntryTime = e.EntryTime,
            DurationMinutes = e.DurationMinutes,
            IsApplied = e.IsApplied,
            CreatedAt = e.CreatedAt
        }).ToList();

        return ApiResponse<List<GoalEntryDto>>.Ok(dtos);
    }

    public async Task<ApiResponse<GoalEntryDto>> CreateEntryAsync(Guid userId, CreateGoalEntryDto dto)
    {
        var goal = await _goalRepository.GetByIdAsync(dto.GoalId);
        if (goal is null || goal.UserId != userId)
            return ApiResponse<GoalEntryDto>.Fail("Hedef bulunamadı.");

        var entry = new GoalEntry
        {
            GoalId = dto.GoalId,
            UserId = userId,
            EntryDate = dto.EntryDate,
            EntryTime = dto.EntryTime,
            DurationMinutes = dto.DurationMinutes,
            IsApplied = dto.IsApplied
        };

        await _goalEntryRepository.AddAsync(entry);

        return ApiResponse<GoalEntryDto>.Ok(new GoalEntryDto
        {
            Id = entry.Id,
            GoalId = entry.GoalId,
            GoalTitle = goal.Title,
            EntryDate = entry.EntryDate,
            EntryTime = entry.EntryTime,
            DurationMinutes = entry.DurationMinutes,
            IsApplied = entry.IsApplied,
            CreatedAt = entry.CreatedAt
        }, "Durum kaydı oluşturuldu.");
    }
}
