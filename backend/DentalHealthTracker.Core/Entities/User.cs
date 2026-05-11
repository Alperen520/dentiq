namespace DentalHealthTracker.Core.Entities;

public class User : BaseEntity
{
    public string Email { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty;
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public DateTime BirthDate { get; set; }

    public ICollection<Goal> Goals { get; set; } = new List<Goal>();
    public ICollection<GoalEntry> GoalEntries { get; set; } = new List<GoalEntry>();
    public ICollection<Note> Notes { get; set; } = new List<Note>();
}
