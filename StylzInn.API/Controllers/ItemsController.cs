using Microsoft.AspNetCore.Mvc;
using StylzInn.Core.Models;
using StylzInn.Core.Dtos;
using StylzInn.Infrastructure.Repositories;

namespace StylzInn.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ItemsController : ControllerBase
    {
        private readonly IItemRepository _repo;

        public ItemsController(IItemRepository repo)
        {
            _repo = repo;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var items = await _repo.GetAllAsync();
            var itemDtos = items.Select(item => new ItemDto
            {
                Id = item.Id,
                Name = item.Name,
                Description = item.Description,
                Quantity = item.Quantity,
                Price = item.Price,
                CategoryId = item.CategoryId,
                CategoryName = item.Category?.Name ?? "",
                WarehouseId = item.WarehouseId,
                WarehouseName = item.Warehouse?.Name ?? ""
            }).ToList();
            return Ok(itemDtos);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var item = await _repo.GetByIdAsync(id);
            if (item == null)
                return NotFound();

            var itemDto = new ItemDto
            {
                Id = item.Id,
                Name = item.Name,
                Description = item.Description,
                Quantity = item.Quantity,
                Price = item.Price,
                CategoryId = item.CategoryId,
                CategoryName = item.Category?.Name ?? "",
                WarehouseId = item.WarehouseId,
                WarehouseName = item.Warehouse?.Name ?? ""
            };
            return Ok(itemDto);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateItemDto createItemDto)
        {
            try
            {
                // Check if category exists
                var categoryExists = await _repo.CategoryExistsAsync(createItemDto.CategoryId);
                if (!categoryExists)
                    return BadRequest("Category not found");

                // Check if warehouse exists
                var warehouseExists = await _repo.WarehouseExistsAsync(createItemDto.WarehouseId);
                if (!warehouseExists)
                    return BadRequest("Warehouse not found");

                // Create new item from DTO
                var item = new Item
                {
                    Name = createItemDto.Name,
                    Description = createItemDto.Description,
                    Quantity = createItemDto.Quantity,
                    Price = createItemDto.Price,
                    CategoryId = createItemDto.CategoryId,
                    WarehouseId = createItemDto.WarehouseId
                };

                var created = await _repo.AddAsync(item);
                return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Error creating item: {ex.Message}");
            }
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateItemDto updateItemDto)
        {
            if (id != updateItemDto.Id)
                return BadRequest();

            try
            {
                var existingItem = await _repo.GetByIdAsync(id);
                if (existingItem == null)
                    return NotFound();

                // Check if category exists
                var categoryExists = await _repo.CategoryExistsAsync(updateItemDto.CategoryId);
                if (!categoryExists)
                    return BadRequest("Category not found");

                // Check if warehouse exists
                var warehouseExists = await _repo.WarehouseExistsAsync(updateItemDto.WarehouseId);
                if (!warehouseExists)
                    return BadRequest("Warehouse not found");

                existingItem.Name = updateItemDto.Name;
                existingItem.Description = updateItemDto.Description;
                existingItem.Quantity = updateItemDto.Quantity;
                existingItem.Price = updateItemDto.Price;
                existingItem.CategoryId = updateItemDto.CategoryId;
                existingItem.WarehouseId = updateItemDto.WarehouseId;

                var updated = await _repo.UpdateAsync(existingItem);
                return Ok(updated);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Error updating item: {ex.Message}");
            }
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            await _repo.DeleteAsync(id);
            return NoContent();
        }
    }
}