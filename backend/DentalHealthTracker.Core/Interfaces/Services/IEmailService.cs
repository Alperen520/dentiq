namespace DentalHealthTracker.Core.Interfaces.Services;

public interface IEmailService
{
    Task SendWelcomeEmailAsync(string toEmail, string fullName);
}
