using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace api.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Properties",
                columns: table => new
                {
                    id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    address = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    type = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    description = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    price = table.Column<decimal>(type: "decimal(18,2)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Properties", x => x.id);
                });

            migrationBuilder.CreateTable(
                name: "Spaces",
                columns: table => new
                {
                    id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    type = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    description = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    size = table.Column<int>(type: "int", nullable: false),
                    PropertyId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Spaces", x => x.id);
                    table.ForeignKey(
                        name: "FK_Spaces_Properties_PropertyId",
                        column: x => x.PropertyId,
                        principalTable: "Properties",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.InsertData(
                table: "Properties",
                columns: new[] { "id", "address", "description", "price", "type" },
                values: new object[,]
                {
                    { 1, "123 Main St", "Family house", 350000m, "house" },
                    { 2, "456 Oak Ave", "Modern apartment", 220000m, "apartment" },
                    { 3, "789 Pine Rd", "Luxury condo", 450000m, "condo" },
                    { 4, "321 Maple Dr", "Cozy house", 300000m, "house" },
                    { 5, "654 Elm St", "Spacious apartment", 275000m, "apartment" }
                });

            migrationBuilder.InsertData(
                table: "Spaces",
                columns: new[] { "id", "PropertyId", "description", "size", "type" },
                values: new object[,]
                {
                    { 1, 1, "Master bedroom", 20, "bedroom" },
                    { 2, 1, "Modern kitchen", 15, "kitchen" },
                    { 3, 1, "Spacious living room", 25, "living room" },
                    { 4, 2, "Guest bedroom", 18, "bedroom" },
                    { 5, 2, "Full bathroom", 10, "bathroom" },
                    { 6, 3, "Main bedroom", 22, "bedroom" },
                    { 7, 3, "Open kitchen", 14, "kitchen" },
                    { 8, 3, "Large balcony", 12, "balcony" },
                    { 9, 4, "Bedroom", 16, "bedroom" },
                    { 10, 4, "Living area", 20, "living room" },
                    { 11, 5, "Bedroom", 17, "bedroom" },
                    { 12, 5, "Kitchen", 13, "kitchen" },
                    { 13, 5, "Bathroom", 9, "bathroom" },
                    { 14, 5, "Living room", 21, "living room" }
                });

            migrationBuilder.CreateIndex(
                name: "IX_Properties_price",
                table: "Properties",
                column: "price");

            migrationBuilder.CreateIndex(
                name: "IX_Properties_type",
                table: "Properties",
                column: "type");

            migrationBuilder.CreateIndex(
                name: "IX_Spaces_PropertyId",
                table: "Spaces",
                column: "PropertyId");

            migrationBuilder.CreateIndex(
                name: "IX_Spaces_size",
                table: "Spaces",
                column: "size");

            migrationBuilder.CreateIndex(
                name: "IX_Spaces_type",
                table: "Spaces",
                column: "type");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Spaces");

            migrationBuilder.DropTable(
                name: "Properties");
        }
    }
}
