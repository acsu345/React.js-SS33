import { createStore, combineReducers } from "redux";
import { productReducer } from "../reducers/product.reducer";
import { cartReducer } from "../reducers/cart.reducer";
import { notificationReducer } from "../reducers/notification.reducer";
const rootReducer = combineReducers({
  products: productReducer,
  cart: cartReducer,
  notification: notificationReducer,
});
export const store = createStore(rootReducer);
export type RootState = ReturnType<typeof rootReducer>;
