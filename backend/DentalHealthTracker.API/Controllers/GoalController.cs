using System.Security.Claims;
using DentalHealthTracker.API.Filters;
using DentalHealthTracker.Core.DTOs.Goal;
using DentalHealthTracker.Core.Interfaces.Services;
using Microsoft.AspNetCore.Mvc;

namespace DentalHealthTracker.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class GoalController : ControllerBase
{
    private readonly IGoalService _goalService;

    public GoalController(IGoalService goalService)
    {
        _goalService = goalService;
    }

    private Guid GetUserId() =>
        Guid.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

    [HttpGet]
    public async Task<IActionResult> GetGoals()
    {
        var result = await _goalService.GetUserGoalsAsync(GetUserId());
        return Ok(result);
    }

    [HttpPost]
    public async Task<IActionResult> CreateGoal([FromBody] CreateGoalDto dto)
    {
        var result = await _goalService.CreateGoalAsync(GetUserId(), dto);
        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteGoal(Guid id, [FromQuery] bool confirmed = false)
    {
        var result = await _goalService.DeleteGoalAsync(GetUserId(), id, confirmed);
        if (!result.Success && result.Message == "CONFIRMATION_REQUIRED")
            return Ok(new { success = false, confirmationRequired = true, message = "Bu hedefe ait durum kayıtları bulunmaktadır. Silmek istediğinize emin misiniz?" });
        return result.Success ? Ok(result) : BadRequest(result);
    }
}
