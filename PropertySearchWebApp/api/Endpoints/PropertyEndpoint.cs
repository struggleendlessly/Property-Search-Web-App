using api.Models;
using api.StaticStrings;
using Microsoft.EntityFrameworkCore;

namespace api.Endpoints
{
    public class PropertyEndpoint
    {
        public static void MapEndpoints(IEndpointRouteBuilder app)
        {
            const string baseUrl = $"{EndpointsStrings.Api}{EndpointsStrings.PropertyGroup}";
            var group = app.MapGroup(baseUrl);

            // GET /properties?type=&min_price=&max_price=
            group.MapGet("", async (ApiDbContext db, string? type, decimal? min_price, decimal? max_price) =>
            {
                var query = db.Properties.Include(p => p.Spaces).AsQueryable();

                if (!string.IsNullOrWhiteSpace(type))
                    query = query.Where(p => p.type == type);

                if (min_price.HasValue)
                    query = query.Where(p => p.price >= min_price.Value);

                if (max_price.HasValue)
                    query = query.Where(p => p.price <= max_price.Value);

                var result = await query.ToListAsync();
                return Results.Ok(result);
            });

            // GET /properties/{id}
            group.MapGet("/{id:int}", async (ApiDbContext db, int id) =>
            {
                var property = await db.Properties
                    .Include(p => p.Spaces)
                    .FirstOrDefaultAsync(p => p.id == id);

                return property is not null ? Results.Ok(property) : Results.NotFound();
            });

            // POST /properties
            group.MapPost("", async (ApiDbContext db, PropertyModel input) =>
            {
                // Basic validation
                if (string.IsNullOrWhiteSpace(input.address) ||
                    string.IsNullOrWhiteSpace(input.type) ||
                    input.price <= 0)
                {
                    return Results.BadRequest("Address, type, and price are required and price must be positive.");
                }

                // Validate spaces if present
                if (input.Spaces != null)
                {
                    foreach (var space in input.Spaces)
                    {
                        if (string.IsNullOrWhiteSpace(space.type) ||
                            space.size <= 0)
                        {
                            return Results.BadRequest("Each space must have a type and a positive size.");
                        }
                    }
                }

                db.Properties.Add(input);
                await db.SaveChangesAsync();
                return Results.Created($"{baseUrl}/{input.id}", input);
            });
        }
    }
}
