namespace DentalHealthTracker.Core.Entities;

public class GoalEntry : BaseEntity
{
    public Guid GoalId { get; set; }
    public Guid UserId { get; set; }
    public DateOnly EntryDate { get; set; }
    public TimeOnly EntryTime { get; set; }
    public int DurationMinutes { get; set; }
    public bool IsApplied { get; set; }

    public Goal Goal { get; set; } = null!;
    public User User { get; set; } = null!;
}
