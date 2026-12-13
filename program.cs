var builder = WebApplication.CreateBuilder(args);
builder.WebHost.UseUrls("https://anisahakyan2008.github.io/UfarGradCalculator/");

var app = builder.Build();
app.UseDefaultFiles();
app.UseStaticFiles();
app.MapFallbackToFile("index.html");

app.Run();
