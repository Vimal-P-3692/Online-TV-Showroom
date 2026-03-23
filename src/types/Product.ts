/**
 * Product type definition
 * Represents a single TV product in the store
 */
export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  image: string;
  description: string;
}

/**
 * CartItem extends Product with a quantity field
 * Used to track how many of each product are in the cart
 */
export interface CartItem extends Product {
  quantity: number;
}
