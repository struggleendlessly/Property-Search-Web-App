using api.Models;
using api.StaticStrings;
using Microsoft.EntityFrameworkCore;

namespace api.Endpoints
{
    public static class SpaceEndpoint
    {
        public static void MapEndpoints(IEndpointRouteBuilder app)
        {
            const string baseUrl = $"{EndpointsStrings.Api}{EndpointsStrings.SpaceGroup}";
            var group = app.MapGroup(baseUrl);

            // GET /spaces?property_id=&type=&min_size=
            group.MapGet("", async (ApiDbContext db, int? property_id, string? type, int? min_size) =>
            {
                var query = db.Spaces.AsQueryable();

                if (property_id.HasValue)
                    query = query.Where(s => s.PropertyId == property_id.Value);

                if (!string.IsNullOrWhiteSpace(type))
                    query = query.Where(s => s.type == type);

                if (min_size.HasValue)
                    query = query.Where(s => s.size >= min_size.Value);

                var result = await query.ToListAsync();
                return Results.Ok(result);
            });
        }
    }
}
