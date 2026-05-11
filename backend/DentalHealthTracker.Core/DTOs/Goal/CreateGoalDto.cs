using System.ComponentModel.DataAnnotations;
using DentalHealthTracker.Core.Enums;

namespace DentalHealthTracker.Core.DTOs.Goal;

public class CreateGoalDto
{
    [Required(ErrorMessage = "Başlık zorunludur.")]
    public string Title { get; set; } = string.Empty;

    public string? Description { get; set; }

    [Required(ErrorMessage = "Periyot tipi zorunludur.")]
    public PeriodType PeriodType { get; set; }

    [Range(1, 100, ErrorMessage = "Periyot değeri 1-100 arasında olmalıdır.")]
    public int PeriodValue { get; set; } = 1;

    [Required(ErrorMessage = "Önem derecesi zorunludur.")]
    public ImportanceLevel Importance { get; set; }
}
