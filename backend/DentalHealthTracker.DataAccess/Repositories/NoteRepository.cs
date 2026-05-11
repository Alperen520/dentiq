using DentalHealthTracker.Core.Entities;
using DentalHealthTracker.Core.Interfaces.Repositories;
using DentalHealthTracker.DataAccess.Context;
using Microsoft.EntityFrameworkCore;

namespace DentalHealthTracker.DataAccess.Repositories;

public class NoteRepository : GenericRepository<Note>, INoteRepository
{
    public NoteRepository(AppDbContext context) : base(context) { }

    public async Task<IEnumerable<Note>> GetByUserIdAsync(Guid userId)
        => await _dbSet
            .Where(n => n.UserId == userId)
            .OrderByDescending(n => n.CreatedAt)
            .ToListAsync();
}
