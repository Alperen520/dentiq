namespace DentalHealthTracker.Core.Entities;

public class Note : BaseEntity
{
    public Guid UserId { get; set; }
    public string Description { get; set; } = string.Empty;
    public string? ImagePath { get; set; }

    public User User { get; set; } = null!;
}
