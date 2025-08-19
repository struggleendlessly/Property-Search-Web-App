using api.StaticStrings;

using Microsoft.AspNetCore.Mvc;

namespace api.Endpoints
{
    public static class SpaceEndpoint
    {
        public static void MapEndpoints(IEndpointRouteBuilder app)
        {
            const string baseUrl = $"{EndpointsStrings.Api}{EndpointsStrings.SpaceGroup}";
            var group = app.MapGroup(baseUrl);

           // group.MapGet(string.Empty, GetUserAsync);
        }



    }
}
