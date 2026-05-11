using DentalHealthTracker.Core.Entities;
using DentalHealthTracker.Core.Interfaces.Repositories;
using DentalHealthTracker.DataAccess.Context;
using Microsoft.EntityFrameworkCore;

namespace DentalHealthTracker.DataAccess.Repositories;

public class GoalEntryRepository : GenericRepository<GoalEntry>, IGoalEntryRepository
{
    public GoalEntryRepository(AppDbContext context) : base(context) { }

    public async Task<IEnumerable<GoalEntry>> GetByUserIdAsync(Guid userId, int days = 7)
    {
        var fromDate = DateOnly.FromDateTime(DateTime.UtcNow.AddDays(-days));
        return await _dbSet
            .Where(e => e.UserId == userId && e.EntryDate >= fromDate)
            .Include(e => e.Goal)
            .OrderByDescending(e => e.EntryDate)
            .ThenByDescending(e => e.EntryTime)
            .ToListAsync();
    }

    public async Task<IEnumerable<GoalEntry>> GetByGoalIdAsync(Guid goalId)
        => await _dbSet
            .Where(e => e.GoalId == goalId)
            .OrderByDescending(e => e.EntryDate)
            .ToListAsync();

    public async Task<bool> GoalHasEntriesAsync(Guid goalId)
        => await _dbSet.AnyAsync(e => e.GoalId == goalId);
}
