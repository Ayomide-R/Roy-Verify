using Microsoft.AspNetCore.Mvc;
using Roy.VirtualSms.Api.Models;
using Roy.VirtualSms.Api.Services;

namespace Roy.VirtualSms.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class NumbersController : ControllerBase
{
    private readonly ProviderService _providerService;
    // In a real app, inject a Repository/DbContext here too
    private static readonly List<VirtualNumber> _inMemoryDb = new(); 

    public NumbersController(ProviderService providerService)
    {
        _providerService = providerService;
    }

    [HttpGet]
    public IActionResult GetMyNumbers()
    {
        return Ok(_inMemoryDb);
    }

    [HttpPost("rent")]
    public async Task<IActionResult> RentNumber([FromQuery] string country = "US", [FromQuery] string provider = "Telnyx")
    {
        var smsProvider = _providerService.GetProvider(provider);
        var number = await smsProvider.RentNumberAsync(country);
        
        // Assign ID and save to DB
        number.Id = _inMemoryDb.Count + 1;
        _inMemoryDb.Add(number);

        return Ok(number);
    }
}
