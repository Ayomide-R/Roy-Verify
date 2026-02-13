using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;
using Roy.VirtualSms.Api.Hubs;
using Roy.VirtualSms.Api.Models;

namespace Roy.VirtualSms.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class WebhooksController : ControllerBase
{
    private readonly IHubContext<SmsHub> _hubContext;

    public WebhooksController(IHubContext<SmsHub> hubContext)
    {
        _hubContext = hubContext;
    }

    // Telnyx/Twilio will POST here
    [HttpPost("receive")]
    public async Task<IActionResult> ReceiveSms([FromBody] SmsWebhookPayload payload)
    {
        // 1. Save to DB (omitted for prototype)
        
        // 2. Notify Frontend immediately
        await _hubContext.Clients.All.SendAsync("ReceiveSms", payload);
        
        return Ok();
    }
}

// Simple DTO for the webhook payload
public class SmsWebhookPayload
{
    public string Sender { get; set; } = string.Empty;
    public string Receiver { get; set; } = string.Empty;
    public string Message { get; set; } = string.Empty;
    public string Timestamp { get; set; } = DateTime.UtcNow.ToString();
}
