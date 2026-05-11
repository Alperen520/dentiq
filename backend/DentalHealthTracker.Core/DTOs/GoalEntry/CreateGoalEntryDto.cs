using System.ComponentModel.DataAnnotations;

namespace DentalHealthTracker.Core.DTOs.GoalEntry;

public class CreateGoalEntryDto
{
    [Required(ErrorMessage = "Hedef seçimi zorunludur.")]
    public Guid GoalId { get; set; }

    [Required(ErrorMessage = "Tarih zorunludur.")]
    public DateOnly EntryDate { get; set; }

    [Required(ErrorMessage = "Saat zorunludur.")]
    public TimeOnly EntryTime { get; set; }

    [Range(0, 1440, ErrorMessage = "Süre 0-1440 dakika arasında olmalıdır.")]
    public int DurationMinutes { get; set; }

    public bool IsApplied { get; set; }
}
