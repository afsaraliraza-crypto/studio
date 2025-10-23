export interface Product {
  id: string;
  productName: string;
  genericName: string;
  category: string;
  packSize: string;
  stock: number;
  price: number;
  status?: 'short-expiry';
}
