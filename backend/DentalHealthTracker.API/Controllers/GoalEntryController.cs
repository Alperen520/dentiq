using System.Security.Claims;
using DentalHealthTracker.API.Filters;
using DentalHealthTracker.Core.DTOs.GoalEntry;
using DentalHealthTracker.Core.Interfaces.Services;
using Microsoft.AspNetCore.Mvc;

namespace DentalHealthTracker.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class GoalEntryController : ControllerBase
{
    private readonly IGoalEntryService _goalEntryService;

    public GoalEntryController(IGoalEntryService goalEntryService)
    {
        _goalEntryService = goalEntryService;
    }

    private Guid GetUserId() =>
        Guid.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

    [HttpGet]
    public async Task<IActionResult> GetEntries([FromQuery] int days = 7)
    {
        var result = await _goalEntryService.GetUserEntriesAsync(GetUserId(), days);
        return Ok(result);
    }

    [HttpPost]
    public async Task<IActionResult> CreateEntry([FromBody] CreateGoalEntryDto dto)
    {
        var result = await _goalEntryService.CreateEntryAsync(GetUserId(), dto);
        return result.Success ? Ok(result) : BadRequest(result);
    }
}
