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

            group.MapGet("", async (
                ApiDbContext db,
                string? type,
                decimal? min_price,
                decimal? max_price,
                int page = 1,
                int page_size = 12,
                string? sort_by = null,  // "price" | "address" | "type"
                string sort_dir = "asc"  // "asc" | "desc"
            ) =>
            {
                var query = db.Properties.Include(p => p.Spaces).AsQueryable();

                if (!string.IsNullOrWhiteSpace(type))
                    query = query.Where(p => p.type.ToLower() == type.ToLower());

                if (min_price.HasValue)
                    query = query.Where(p => p.price >= min_price.Value);

                if (max_price.HasValue)
                    query = query.Where(p => p.price <= max_price.Value);

                // Sorting
                query = (sort_by?.ToLower(), sort_dir.ToLower()) switch
                {
                    ("price", "desc") => query.OrderByDescending(p => p.price),
                    ("price", _) => query.OrderBy(p => p.price),

                    ("address", "desc") => query.OrderByDescending(p => p.address),
                    ("address", _) => query.OrderBy(p => p.address),

                    ("type", "desc") => query.OrderByDescending(p => p.type),
                    ("type", _) => query.OrderBy(p => p.type),

                    _ => query.OrderBy(p => p.id)
                };

                var total = await query.CountAsync();
                var items = await query
                    .Skip((page - 1) * page_size)
                    .Take(page_size)
                    .ToListAsync();

                return Results.Ok(new { items, total, page, pageSize = page_size });
            });
            //// GET /properties?type=&min_price=&max_price=
            //group.MapGet("", async (ApiDbContext db, string? type, decimal? min_price, decimal? max_price) =>
            //{
            //    var query = db.Properties.Include(p => p.Spaces).AsQueryable();

            //    if (!string.IsNullOrWhiteSpace(type))
            //        query = query.Where(p => p.type == type);

            //    if (min_price.HasValue)
            //        query = query.Where(p => p.price >= min_price.Value);

            //    if (max_price.HasValue)
            //        query = query.Where(p => p.price <= max_price.Value);

            //    var result = await query.ToListAsync();
            //    return Results.Ok(result);
            //});
            group.MapGet("/stats", async (ApiDbContext db) =>
            {
                var totalProperties = await db.Properties.CountAsync();
                var averagePrice = totalProperties > 0 ? await db.Properties.AverageAsync(p => p.price) : 0;

                var spacesQuery = db.Spaces.AsQueryable();
                var hasSpaces = await spacesQuery.AnyAsync();
                var averageSpaceSize = hasSpaces ? await spacesQuery.AverageAsync(s => s.size) : 0;

                var propertyTypesList = await db.Properties
                    .GroupBy(p => p.type)
                    .Select(g => new { type = g.Key, count = g.Count() })
                    .ToListAsync();
                var propertyTypes = propertyTypesList.ToDictionary(x => x.type, x => x.count);

                return Results.Ok(new { totalProperties, averagePrice, averageSpaceSize, propertyTypes });
            });            // GET /properties/{id}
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
