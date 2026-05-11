using DentalHealthTracker.Core.Entities;

namespace DentalHealthTracker.Core.Interfaces.Repositories;

public interface IGoalRepository : IGenericRepository<Goal>
{
    Task<IEnumerable<Goal>> GetByUserIdAsync(Guid userId);
    Task<Goal?> GetByIdWithEntriesAsync(Guid id);
}
