import { createSlice, nanoid } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export type ShoppingItem = {
  id: string,
  name: string,
  quantity: number,
  purchased: boolean
}

const initialState: ShoppingItem[] = [];

const shoppingSlice = createSlice({
  name: 'shopping',
  initialState,
  reducers: {
    addItem: {
      prepare(name: string, quantity: number) {
        return {
          payload: { id: nanoid(), name, quantity, purchased: false },
        };
      },
      reducer(items, action: PayloadAction<ShoppingItem>) {
        items.push(action.payload);
      },
    },
    togglePurchased(items, action: PayloadAction<string>) {
      const item = items.find((entry) => entry.id === action.payload);

      if (item) {
        item.purchased = !item.purchased;
      }
    },
    editItem(items, action: PayloadAction<Pick<ShoppingItem, 'id' | 'name' | 'quantity'>>) {
      const { id, name, quantity } = action.payload;
      const item = items.find((entry) => entry.id === id);

      if (item) {
        item.name = name;
        item.quantity = quantity;
      }
    },
    deleteItem(items, action: PayloadAction<string>) {
      const index = items.findIndex((item) => item.id === action.payload);

      if (index !== -1) {
        items.splice(index, 1);
      }
    },
    restoreItems(_items, action: PayloadAction<ShoppingItem[]>) {
      return action.payload;
    },
  },
});

export const { addItem, togglePurchased, editItem, deleteItem, restoreItems } = shoppingSlice.actions;
export default shoppingSlice.reducer;
