using StylzInn.Core.Models;

public interface IItemRepository
{
    Task<Item?> GetByIdAsync(int id);
    Task<List<Item>> GetAllAsync();
    Task<Item> AddAsync(Item item);
    Task<Item> UpdateAsync(Item item);
    Task DeleteAsync(int id);

    // Add these methods for checking existence
    Task<bool> CategoryExistsAsync(int categoryId);
    Task<bool> WarehouseExistsAsync(int warehouseId);
}