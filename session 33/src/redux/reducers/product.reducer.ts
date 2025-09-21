import type { AnyAction } from "redux";

export interface IProduct {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  stock:number;
}

interface ProductState {
  products: IProduct[];
}

const initialState: ProductState = {
  products: [
    {
      id: 1,
      name: "Pizza",
      price: 30,
      description:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. At dicta asperiores veniam repellat unde debitis quisquam magnam magni ut deleniti!",
      image: "https://static.tildacdn.com/tild6532-3236-4539-b435-363765326239/jZ8gYiJ_aQul0smIVNW2.jpeg",
      stock: 20
    },
    {
      id: 2,
      name: "Hamburger",
      price: 15,
      description:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. At dicta asperiores veniam repellat unde debitis quisquam magnam magni ut deleniti!",
      image: "https://facts.net/wp-content/uploads/2021/06/hamburger-with-fries.jpg",
      stock:27
    },
    {
      id: 3,
      name: "Bread",
      price: 20,
      description:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. At dicta asperiores veniam repellat unde debitis quisquam magnam magni ut deleniti!",
      image: "https://tse1.mm.bing.net/th/id/OIP.IxSQxenayDYM2oZcHwj7PgHaEo?pid=Api&P=0&h=180",
      stock:17
    },
    {
      id: 4,
      name: "Cake",
      price: 10,
      description:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. At dicta asperiores veniam repellat unde debitis quisquam magnam magni ut deleniti!",
      image: "https://inbloombakery.com/wp-content/uploads/2021/05/Chocolate-Berry-Cake-2-1.jpg",
      stock:50
    },
  ],
};

export const productReducer = (
  state = initialState,
  action: AnyAction
): ProductState => {
  switch (action.type) {
    default:
      return state;
  }
};
