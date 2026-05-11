using DentalHealthTracker.Core.Entities;

namespace DentalHealthTracker.Core.Interfaces.Repositories;

public interface IGoalEntryRepository : IGenericRepository<GoalEntry>
{
    Task<IEnumerable<GoalEntry>> GetByUserIdAsync(Guid userId, int days = 7);
    Task<IEnumerable<GoalEntry>> GetByGoalIdAsync(Guid goalId);
    Task<bool> GoalHasEntriesAsync(Guid goalId);
}
