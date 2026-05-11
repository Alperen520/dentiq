using DentalHealthTracker.Core.Interfaces.Services;
using MailKit.Net.Smtp;
using Microsoft.Extensions.Configuration;
using MimeKit;

namespace DentalHealthTracker.Business.Services;

public class EmailService : IEmailService
{
    private readonly IConfiguration _configuration;

    public EmailService(IConfiguration configuration)
    {
        _configuration = configuration;
    }

    public async Task SendWelcomeEmailAsync(string toEmail, string fullName)
    {
        var message = new MimeMessage();
        message.From.Add(new MailboxAddress(
            _configuration["Email:SenderName"],
            _configuration["Email:SenderEmail"]));
        message.To.Add(new MailboxAddress(fullName, toEmail));
        message.Subject = "Ağız ve Diş Sağlığı Takip - Hoş Geldiniz!";

        var bodyBuilder = new BodyBuilder
        {
            HtmlBody = $@"
<!DOCTYPE html>
<html>
<head><meta charset='utf-8'></head>
<body style='font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;'>
    <div style='background: #1976D2; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;'>
        <h1 style='color: white; margin: 0;'>🦷 Diş Sağlığı Takip</h1>
    </div>
    <div style='padding: 30px; background: #f9f9f9; border-radius: 0 0 8px 8px;'>
        <h2>Hoş Geldiniz, {fullName}!</h2>
        <p>Ağız ve diş sağlığı takip uygulamasına başarıyla kaydoldunuz.</p>
        <p>Uygulamada yapabilecekleriniz:</p>
        <ul>
            <li>✅ Günlük diş bakım alışkanlıklarınızı takip edin</li>
            <li>🎯 Sağlık hedefleri belirleyin</li>
            <li>📊 İlerlemenizi görüntüleyin</li>
            <li>💡 Kişiselleştirilmiş öneriler alın</li>
        </ul>
        <p>Sağlıklı gülüşler dileriz! 😊</p>
    </div>
</body>
</html>"
        };

        message.Body = bodyBuilder.ToMessageBody();

        using var client = new SmtpClient();
        await client.ConnectAsync(
            _configuration["Email:SmtpHost"],
            int.Parse(_configuration["Email:SmtpPort"]!),
            MailKit.Security.SecureSocketOptions.StartTls);

        await client.AuthenticateAsync(
            _configuration["Email:Username"],
            _configuration["Email:Password"]);

        await client.SendAsync(message);
        await client.DisconnectAsync(true);
    }
}
