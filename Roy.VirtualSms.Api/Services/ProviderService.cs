using Roy.VirtualSms.Api.Models;

namespace Roy.VirtualSms.Api.Services;

public interface IProvider
{
    string ProviderName { get; }
    Task<VirtualNumber> RentNumberAsync(string countryCode);
    // Task<bool> ReleaseNumberAsync(string phoneNumber);
}

public class TelnyxProvider : IProvider
{
    public string ProviderName => "Telnyx";

    public async Task<VirtualNumber> RentNumberAsync(string countryCode)
    {
        // REAL IMPLEMENTATION WOULD CALL TELNYX API
        // For prototype, we return a mock number from the "pool"
        await Task.Delay(1000); // Simulate API latency
        return new VirtualNumber
        {
            PhoneNumber = "+1" + new Random().Next(1000000000, 2000000000).ToString(),
            CountryCode = countryCode,
            Provider = ProviderName,
            Expiry = DateTime.UtcNow.AddMinutes(30)
        };
    }
}

public class ProviderService
{
    private readonly IEnumerable<IProvider> _providers;

    public ProviderService(IEnumerable<IProvider> providers)
    {
        _providers = providers;
    }

    public IProvider GetProvider(string name)
    {
        return _providers.FirstOrDefault(p => p.ProviderName == name) 
               ?? _providers.First(); // Default to first available
    }
}
