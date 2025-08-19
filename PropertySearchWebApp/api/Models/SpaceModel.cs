using Microsoft.EntityFrameworkCore;

using System.Text.Json.Serialization;

namespace api.Models
{
    [Index(nameof(size))]
    [Index(nameof(type))]
    public class SpaceModel
    {
        public int id { get; set; }
        public string type { get; set; }
        public string description { get; set; }
        public int size { get; set; }

        public int PropertyId { get; set; }
        [JsonIgnore]
        public virtual PropertyModel Property { get; set; }
    }
}
