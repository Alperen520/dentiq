namespace DentalHealthTracker.Core.DTOs.Note;

public class NoteDto
{
    public Guid Id { get; set; }
    public string Description { get; set; } = string.Empty;
    public string? ImageUrl { get; set; }
    public DateTime CreatedAt { get; set; }
}
