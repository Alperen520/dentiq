using DentalHealthTracker.Core.Entities;

namespace DentalHealthTracker.Core.Interfaces.Repositories;

public interface IRecommendationRepository : IGenericRepository<Recommendation>
{
    Task<Recommendation?> GetRandomActiveAsync();
}
