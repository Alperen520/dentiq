using DentalHealthTracker.Core.Entities;
using DentalHealthTracker.Core.Interfaces.Repositories;
using DentalHealthTracker.DataAccess.Context;
using Microsoft.EntityFrameworkCore;

namespace DentalHealthTracker.DataAccess.Repositories;

public class RecommendationRepository : GenericRepository<Recommendation>, IRecommendationRepository
{
    public RecommendationRepository(AppDbContext context) : base(context) { }

    public async Task<Recommendation?> GetRandomActiveAsync()
    {
        var count = await _dbSet.CountAsync(r => r.IsActive);
        if (count == 0) return null;

        var skip = Random.Shared.Next(count);
        return await _dbSet
            .Where(r => r.IsActive)
            .Skip(skip)
            .FirstOrDefaultAsync();
    }
}
