namespace Roy.VirtualSms.Api.Models;

public class VirtualNumber
{
    public int Id { get; set; }
    public string PhoneNumber { get; set; } = string.Empty;
    public string CountryCode { get; set; } = "US";
    public string Provider { get; set; } = "Telnyx"; // Strategy pattern key
    public string Status { get; set; } = "Active";
    public DateTime Expiry { get; set; }
}
