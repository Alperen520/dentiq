using DentalHealthTracker.Core.Entities;

namespace DentalHealthTracker.Core.Interfaces.Repositories;

public interface IUserRepository : IGenericRepository<User>
{
    Task<User?> GetByEmailAsync(string email);
    Task<bool> EmailExistsAsync(string email, Guid? excludeUserId = null);
}
