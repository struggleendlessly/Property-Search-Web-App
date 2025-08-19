using api.StaticStrings;

namespace api.Endpoints
{
    public class PropertyEndpoint
    {
        public static void MapEndpoints(IEndpointRouteBuilder app)
        {
            const string baseUrl = $"{EndpointsStrings.Api}{EndpointsStrings.PropertyGroup}";
            var group = app.MapGroup(baseUrl);



        }
    }
}
