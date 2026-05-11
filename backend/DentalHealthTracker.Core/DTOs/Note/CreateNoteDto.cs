using System.ComponentModel.DataAnnotations;

namespace DentalHealthTracker.Core.DTOs.Note;

public class CreateNoteDto
{
    [Required(ErrorMessage = "Açıklama zorunludur.")]
    public string Description { get; set; } = string.Empty;
}
