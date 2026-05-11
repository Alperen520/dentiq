using System.Security.Claims;
using DentalHealthTracker.API.Filters;
using DentalHealthTracker.Core.DTOs.Note;
using DentalHealthTracker.Core.Interfaces.Services;
using Microsoft.AspNetCore.Mvc;

namespace DentalHealthTracker.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class NoteController : ControllerBase
{
    private readonly INoteService _noteService;

    public NoteController(INoteService noteService)
    {
        _noteService = noteService;
    }

    private Guid GetUserId() =>
        Guid.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

    [HttpGet]
    public async Task<IActionResult> GetNotes()
    {
        var result = await _noteService.GetUserNotesAsync(GetUserId());
        return Ok(result);
    }

    [HttpPost]
    public async Task<IActionResult> CreateNote([FromForm] CreateNoteDto dto, IFormFile? image)
    {
        var result = await _noteService.CreateNoteAsync(GetUserId(), dto, image);
        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteNote(Guid id)
    {
        var result = await _noteService.DeleteNoteAsync(GetUserId(), id);
        return result.Success ? Ok(result) : BadRequest(result);
    }
}
