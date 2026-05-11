using DentalHealthTracker.Core.DTOs.GoalEntry;

namespace DentalHealthTracker.Core.DTOs.Dashboard;

public class DashboardDto
{
    public string UserFullName { get; set; } = string.Empty;
    public List<GoalEntryDto> RecentEntries { get; set; } = new();
    public string? Recommendation { get; set; }
}

public class HealthSummaryDto
{
    public List<GoalEntryDto> Last7DaysEntries { get; set; } = new();
    public string? Recommendation { get; set; }
    public int TotalGoals { get; set; }
    public int CompletedToday { get; set; }
}
