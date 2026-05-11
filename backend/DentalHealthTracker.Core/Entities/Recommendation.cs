namespace DentalHealthTracker.Core.Entities;

public class Recommendation : BaseEntity
{
    public string Content { get; set; } = string.Empty;
    public bool IsActive { get; set; } = true;
}
