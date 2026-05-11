using DentalHealthTracker.Core.Enums;

namespace DentalHealthTracker.Core.DTOs.Goal;

public class GoalDto
{
    public Guid Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public PeriodType PeriodType { get; set; }
    public int PeriodValue { get; set; }
    public ImportanceLevel Importance { get; set; }
    public DateTime CreatedAt { get; set; }
    public bool HasEntries { get; set; }
}
