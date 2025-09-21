import  type { AnyAction } from "redux";
import type { IProduct } from "./product.reducer";

export interface CartItem extends IProduct {
  quantity: number;
}

interface CartState {
  cart: CartItem[];
}

const loadCart = (): CartItem[] => {
  const data = localStorage.getItem("cart");
  return data ? JSON.parse(data) : [];
};

const saveCart = (cart: CartItem[]) => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

const initialState: CartState = {
  cart: loadCart(),
};

export const cartReducer = (
  state = initialState,
  action: AnyAction
): CartState => {
  switch (action.type) {
    case "ADD_TO_CART": {
      const product: IProduct = action.payload;
      const existing = state.cart.find((item) => item.id === product.id);

      let newCart: CartItem[] = [];

      if (existing) {
        if (existing.quantity + 1 > product.stock) {
          alert("Số lượng sản phẩm vượt quá số lượng trong kho");
          return state;
        }
        newCart = state.cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        if (product.stock < 1) {
          alert("Sản phẩm đã hết hàng!");
          return state;
        }
        newCart = [...state.cart, { ...product, quantity: 1 }];
      }

      saveCart(newCart);
      return { ...state, cart: newCart };
    }

    case "UPDATE_CART": {
      const { id, quantity } = action.payload;
      const newCart = state.cart.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item
      );
      saveCart(newCart);
      return { ...state, cart: newCart };
    }

     case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter(
          (item) => item.id !== action.payload // phải đúng id
        ),
      };

    default:
      return state;
  }
};
