using DentalHealthTracker.Core.DTOs.Common;
using DentalHealthTracker.Core.DTOs.Note;
using Microsoft.AspNetCore.Http;

namespace DentalHealthTracker.Core.Interfaces.Services;

public interface INoteService
{
    Task<ApiResponse<List<NoteDto>>> GetUserNotesAsync(Guid userId);
    Task<ApiResponse<NoteDto>> CreateNoteAsync(Guid userId, CreateNoteDto dto, IFormFile? image);
    Task<ApiResponse<bool>> DeleteNoteAsync(Guid userId, Guid noteId);
}
