using Microsoft.EntityFrameworkCore;
using StylzInn.Core.Models;
using StylzInn.Infrastructure.Data;

namespace StylzInn.Infrastructure.Repositories
{
    public class ItemRepository : IItemRepository
    {
        private readonly AppDbContext _context;

        public ItemRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<Item>> GetAllAsync()
        {
            return await _context.Items!
                .Include(c => c.Category)
                .Include(w => w.Warehouse)
                .ToListAsync();
        }

        public async Task<Item?> GetByIdAsync(int id)
        {
            return await _context.Items!
                .Include(c => c.Category)
                .Include(w => w.Warehouse)
                .FirstOrDefaultAsync(i => i.Id == id);
        }

        public async Task<bool> CategoryExistsAsync(int categoryId)
        {
            return await _context.Categories!.AnyAsync(c => c.Id == categoryId);
        }

        public async Task<bool> WarehouseExistsAsync(int warehouseId)
        {
            return await _context.Warehouses!.AnyAsync(w => w.Id == warehouseId);
        }

        public async Task<Item> AddAsync(Item item)
        {
            _context.Items!.Add(item);
            await _context.SaveChangesAsync();
            return item;
        }

        public async Task<Item> UpdateAsync(Item item)
        {
            _context.Items!.Update(item);
            await _context.SaveChangesAsync();
            return item;
        }

        public async Task DeleteAsync(int id)
        {
            var item = await _context.Items!.FindAsync(id);
            if (item != null)
            {
                _context.Items.Remove(item);
                await _context.SaveChangesAsync();
            }
        }
    }
}
