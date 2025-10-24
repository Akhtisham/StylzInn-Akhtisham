using Microsoft.EntityFrameworkCore;
using StylzInn.Core.Models;

namespace StylzInn.Infrastructure.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Item>? Items { get; set; }
        public DbSet<Category>? Categories { get; set; }
        public DbSet<Warehouse>? Warehouses { get; set; }
    }
}
