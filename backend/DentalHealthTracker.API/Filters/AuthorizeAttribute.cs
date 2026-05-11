using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;
using System.Security.Claims;

namespace DentalHealthTracker.API.Filters;

[AttributeUsage(AttributeTargets.Class | AttributeTargets.Method)]
public class AuthorizeAttribute : Attribute, IAuthorizationFilter
{
    public void OnAuthorization(AuthorizationFilterContext context)
    {
        var userId = context.HttpContext.User.FindFirst(ClaimTypes.NameIdentifier);
        if (userId is null)
        {
            context.Result = new UnauthorizedObjectResult(new
            {
                success = false,
                message = "Oturum açmanız gerekmektedir."
            });
        }
    }
}
