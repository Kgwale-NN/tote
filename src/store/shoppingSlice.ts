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
  },
});

export const { addItem, togglePurchased } = shoppingSlice.actions;
export default shoppingSlice.reducer;
