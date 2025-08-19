using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Internal;

namespace api.Models
{
    public class ApiDbContext : DbContext
    {
        public ApiDbContext(DbContextOptions<ApiDbContext> options)
            : base(options)
        {
        }

        public DbSet<PropertyModel> Properties { get; set; }
        public DbSet<SpaceModel> Spaces { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Seed 5 properties
            modelBuilder.Entity<PropertyModel>().HasData(
                new PropertyModel { id = 1, address = "123 Main St", type = "house", description = "Family house", price = 350000m },
                new PropertyModel { id = 2, address = "456 Oak Ave", type = "apartment", description = "Modern apartment", price = 220000m },
                new PropertyModel { id = 3, address = "789 Pine Rd", type = "condo", description = "Luxury condo", price = 450000m },
                new PropertyModel { id = 4, address = "321 Maple Dr", type = "house", description = "Cozy house", price = 300000m },
                new PropertyModel { id = 5, address = "654 Elm St", type = "apartment", description = "Spacious apartment", price = 275000m }
            );

            // Seed 2-5 spaces for each property
            modelBuilder.Entity<SpaceModel>().HasData(
                // Property 1
                new SpaceModel { id = 1, type = "bedroom", description = "Master bedroom", size = 20, PropertyId = 1 },
                new SpaceModel { id = 2, type = "kitchen", description = "Modern kitchen", size = 15, PropertyId = 1 },
                new SpaceModel { id = 3, type = "living room", description = "Spacious living room", size = 25, PropertyId = 1 },

                // Property 2
                new SpaceModel { id = 4, type = "bedroom", description = "Guest bedroom", size = 18, PropertyId = 2 },
                new SpaceModel { id = 5, type = "bathroom", description = "Full bathroom", size = 10, PropertyId = 2 },

                // Property 3
                new SpaceModel { id = 6, type = "bedroom", description = "Main bedroom", size = 22, PropertyId = 3 },
                new SpaceModel { id = 7, type = "kitchen", description = "Open kitchen", size = 14, PropertyId = 3 },
                new SpaceModel { id = 8, type = "balcony", description = "Large balcony", size = 12, PropertyId = 3 },

                // Property 4
                new SpaceModel { id = 9, type = "bedroom", description = "Bedroom", size = 16, PropertyId = 4 },
                new SpaceModel { id = 10, type = "living room", description = "Living area", size = 20, PropertyId = 4 },

                // Property 5
                new SpaceModel { id = 11, type = "bedroom", description = "Bedroom", size = 17, PropertyId = 5 },
                new SpaceModel { id = 12, type = "kitchen", description = "Kitchen", size = 13, PropertyId = 5 },
                new SpaceModel { id = 13, type = "bathroom", description = "Bathroom", size = 9, PropertyId = 5 },
                new SpaceModel { id = 14, type = "living room", description = "Living room", size = 21, PropertyId = 5 }
            );
        }
    }
}
