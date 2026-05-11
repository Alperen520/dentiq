namespace DentalHealthTracker.Core.DTOs.GoalEntry;

public class GoalEntryDto
{
    public Guid Id { get; set; }
    public Guid GoalId { get; set; }
    public string GoalTitle { get; set; } = string.Empty;
    public DateOnly EntryDate { get; set; }
    public TimeOnly EntryTime { get; set; }
    public int DurationMinutes { get; set; }
    public bool IsApplied { get; set; }
    public DateTime CreatedAt { get; set; }
}
