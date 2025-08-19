using Microsoft.EntityFrameworkCore;

namespace api.Models
{
    [Index(nameof(price))]
    [Index(nameof(type))]
    public class PropertyModel
    {
        public int id { get; set; }
        public string address { get; set; }
        public string type { get; set; }
        public string description { get; set; }
        public decimal price { get; set; }

        public virtual ICollection<SpaceModel> Spaces { get; set; } = new List<SpaceModel>();
    }
}
