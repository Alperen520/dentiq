using DentalHealthTracker.Core.Entities;
using DentalHealthTracker.Core.Interfaces.Repositories;
using DentalHealthTracker.DataAccess.Context;
using Microsoft.EntityFrameworkCore;

namespace DentalHealthTracker.DataAccess.Repositories;

public class GoalRepository : GenericRepository<Goal>, IGoalRepository
{
    public GoalRepository(AppDbContext context) : base(context) { }

    public async Task<IEnumerable<Goal>> GetByUserIdAsync(Guid userId)
        => await _dbSet
            .Where(g => g.UserId == userId)
            .Include(g => g.GoalEntries)
            .OrderByDescending(g => g.CreatedAt)
            .ToListAsync();

    public async Task<Goal?> GetByIdWithEntriesAsync(Guid id)
        => await _dbSet
            .Include(g => g.GoalEntries)
            .FirstOrDefaultAsync(g => g.Id == id);
}
