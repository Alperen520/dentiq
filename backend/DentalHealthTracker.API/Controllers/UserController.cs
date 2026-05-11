using System.Security.Claims;
using DentalHealthTracker.API.Filters;
using DentalHealthTracker.Core.DTOs.User;
using DentalHealthTracker.Core.Interfaces.Services;
using Microsoft.AspNetCore.Mvc;

namespace DentalHealthTracker.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class UserController : ControllerBase
{
    private readonly IUserService _userService;

    public UserController(IUserService userService)
    {
        _userService = userService;
    }

    private Guid GetUserId() =>
        Guid.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

    [HttpGet("profile")]
    public async Task<IActionResult> GetProfile()
    {
        var result = await _userService.GetProfileAsync(GetUserId());
        return result.Success ? Ok(result) : BadRequest(result);
    }

    [HttpPut("profile")]
    public async Task<IActionResult> UpdateProfile([FromBody] UpdateProfileDto dto)
    {
        var result = await _userService.UpdateProfileAsync(GetUserId(), dto);
        return result.Success ? Ok(result) : BadRequest(result);
    }
}
