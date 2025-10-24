namespace StylzInn.Core.Models
{
    public class Item
    {
        public int Id { get; set; }
        public string Name { get; set; } = null!;
        public string? Description { get; set; }
        public int Quantity { get; set; }
        public decimal Price { get; set; }

        // Foreign keys
        public int CategoryId { get; set; }
        public int WarehouseId { get; set; }

        // Navigation
        public Category? Category { get; set; }
        public Warehouse? Warehouse { get; set; }
    }
}
