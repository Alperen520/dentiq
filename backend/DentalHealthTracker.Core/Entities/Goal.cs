using DentalHealthTracker.Core.Enums;

namespace DentalHealthTracker.Core.Entities;

public class Goal : BaseEntity
{
    public Guid UserId { get; set; }
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public PeriodType PeriodType { get; set; }
    public int PeriodValue { get; set; } = 1;
    public ImportanceLevel Importance { get; set; }

    public User User { get; set; } = null!;
    public ICollection<GoalEntry> GoalEntries { get; set; } = new List<GoalEntry>();
}
