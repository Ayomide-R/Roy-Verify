using Microsoft.AspNetCore.SignalR;

namespace Roy.VirtualSms.Api.Hubs;

public class SmsHub : Hub
{
    // Frontend clients connect here.
    // Methods can be called from client -> server if needed.
    
    // Server -> Client:
    // await _hubContext.Clients.All.SendAsync("ReceiveMessage", number, message);
}
