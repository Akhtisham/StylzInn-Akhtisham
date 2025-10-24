export interface Item {
  id: number;
  name: string;
  description?: string;
  quantity: number;
  price: number;
  categoryId: number;
  categoryName?: string;
  warehouseId: number;
  warehouseName?: string;
}
