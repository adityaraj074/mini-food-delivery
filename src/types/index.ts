export type MenuItem = {
  id: number;
  name: string;
  price: number;
};

export type Restaurant = {
  id: number;
  name: string;
  rating: number;
  image: string;
  menu: MenuItem[];
};

export type CartItem = MenuItem & {
  quantity: number;
};
