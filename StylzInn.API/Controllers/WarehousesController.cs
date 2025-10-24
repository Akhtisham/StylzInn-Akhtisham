using Microsoft.AspNetCore.Mvc;
using StylzInn.Core.Models;
using StylzInn.Core.Interface;
using StylzInn.Core.Dtos;

namespace StylzInn.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class WarehousesController : ControllerBase
    {
        private readonly IWarehouseRepository _warehouseRepository;

        public WarehousesController(IWarehouseRepository warehouseRepository)
        {
            _warehouseRepository = warehouseRepository;
        }

        // GET: api/Warehouses
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Warehouse>>> GetWarehouses()
        {
            var warehouses = await _warehouseRepository.GetAllAsync();
            return Ok(warehouses);
        }

        // GET: api/Warehouses/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Warehouse>> GetWarehouse(int id)
        {
            var warehouse = await _warehouseRepository.GetByIdAsync(id);

            if (warehouse == null)
            {
                return NotFound();
            }

            return Ok(warehouse);
        }

        // POST: api/Warehouses
        [HttpPost]
        public async Task<ActionResult<Warehouse>> PostWarehouse(CreateWarehouseDto createWarehouseDto)
        {
            var warehouse = new Warehouse
            {
                Name = createWarehouseDto.Name,
                Location = createWarehouseDto.Location
            };

            await _warehouseRepository.AddAsync(warehouse);
            return CreatedAtAction(nameof(GetWarehouse), new { id = warehouse.Id }, warehouse);
        }

        // PUT: api/Warehouses/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutWarehouse(int id, UpdateWarehouseDto updateWarehouseDto)
        {
            var existingWarehouse = await _warehouseRepository.GetByIdAsync(id);
            if (existingWarehouse == null)
            {
                return NotFound();
            }

            existingWarehouse.Name = updateWarehouseDto.Name;
            existingWarehouse.Location = updateWarehouseDto.Location;

            await _warehouseRepository.UpdateAsync(existingWarehouse);
            return NoContent();
        }

        // DELETE: api/Warehouses/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteWarehouse(int id)
        {
            var warehouse = await _warehouseRepository.GetByIdAsync(id);
            if (warehouse == null)
            {
                return NotFound();
            }

            await _warehouseRepository.DeleteAsync(id);
            return NoContent();
        }
    }
}