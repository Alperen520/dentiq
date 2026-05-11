using System.Security.Claims;
using DentalHealthTracker.API.Filters;
using DentalHealthTracker.Core.Interfaces.Services;
using Microsoft.AspNetCore.Mvc;

namespace DentalHealthTracker.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class DashboardController : ControllerBase
{
    private readonly IDashboardService _dashboardService;

    public DashboardController(IDashboardService dashboardService)
    {
        _dashboardService = dashboardService;
    }

    private Guid GetUserId() =>
        Guid.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

    [HttpGet]
    public async Task<IActionResult> GetDashboard()
    {
        var result = await _dashboardService.GetDashboardAsync(GetUserId());
        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpGet("health-summary")]
    public async Task<IActionResult> GetHealthSummary()
    {
        var result = await _dashboardService.GetHealthSummaryAsync(GetUserId());
        return result.Success ? Ok(result) : BadRequest(result);
    }
}
