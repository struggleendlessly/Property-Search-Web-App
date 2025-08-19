using Microsoft.EntityFrameworkCore;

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
        public virtual PropertyModel Property { get; set; }
    }
}
