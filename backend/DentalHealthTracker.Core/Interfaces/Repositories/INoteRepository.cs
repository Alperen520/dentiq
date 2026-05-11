using DentalHealthTracker.Core.Entities;

namespace DentalHealthTracker.Core.Interfaces.Repositories;

public interface INoteRepository : IGenericRepository<Note>
{
    Task<IEnumerable<Note>> GetByUserIdAsync(Guid userId);
}
